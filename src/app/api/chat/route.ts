import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { generateLegalResponse, buildCaseBrief } from '@/lib/ai-engine';
import {
  appendMessage,
  ensureSession,
  getMessages,
  getSessionState,
  newSessionId,
  saveIntake,
} from '@/lib/session-store';
import { MAX_FREE_TURNS } from '@/lib/constants';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const COOKIE_NAME = 'kn_session';
const MAX_MESSAGE_LENGTH = 2000;

const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const bucket = rateBuckets.get(ip);
  if (!bucket || bucket.resetAt < now) {
    rateBuckets.set(ip, { count: 1, resetAt: now + 10 * 60 * 1000 });
    return false;
  }
  bucket.count += 1;
  return bucket.count > 40;
}

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: 'Terlalu banyak permintaan. Silakan coba lagi beberapa saat lagi.' },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => null);
    const message = typeof body?.message === 'string' ? body.message.trim() : '';

    if (!message || message.length < 2) {
      return NextResponse.json({ error: 'Tuliskan pertanyaan Anda terlebih dahulu.' }, { status: 400 });
    }

    if (message.length > MAX_MESSAGE_LENGTH) {
      return NextResponse.json(
        { error: `Pesan terlalu panjang. Maksimal ${MAX_MESSAGE_LENGTH} karakter.` },
        { status: 400 }
      );
    }

    const store = cookies();
    let sessionId = store.get(COOKIE_NAME)?.value;

    if (!sessionId || sessionId.length < 16) {
      sessionId = newSessionId();
      await ensureSession(sessionId);
    } else {
      await ensureSession(sessionId);
    }

    const state = await getSessionState(sessionId);

    if (state.turnsUsed >= MAX_FREE_TURNS) {
      const response = NextResponse.json(
        {
          error: 'Batas percakapan telah tercapai.',
          limitReached: true,
          session: state,
        },
        { status: 429 }
      );
      response.cookies.set(COOKIE_NAME, sessionId, {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        maxAge: 60 * 60 * 24 * 7,
      });
      return response;
    }

    await appendMessage(sessionId, 'user', message);

    const history = await getMessages(sessionId);
    const userMessages = history
      .filter((item) => item.role === 'user')
      .map((item) => item.content)
      .slice(-MAX_FREE_TURNS);

    const payload = await generateLegalResponse(userMessages);
    const followUps = payload.followUpQuestions.slice(0, 3);
    const contentWithFollowUps =
      followUps.length > 0
        ? `${payload.content}\n\n**Yang dapat melengkapi gambaran**\n${followUps
            .map((question) => `• ${question}`)
            .join('\n')}`
        : payload.content;

    await appendMessage(sessionId, 'assistant', contentWithFollowUps, payload.references);

    const newTurns = state.turnsUsed + 1;
    const limitReached = newTurns >= MAX_FREE_TURNS;
    const brief = buildCaseBrief({
      legalArea: payload.intake.legalArea,
      facts: payload.intake.facts,
      urgency: payload.intake.urgency,
    });

    await saveIntake(sessionId, payload.intake, limitReached ? brief : '', limitReached);

    const updatedState = {
      sessionId,
      turnsUsed: newTurns,
      maxTurns: MAX_FREE_TURNS,
      limitReached,
      summary: limitReached ? brief : '',
      intake: payload.intake,
    };

    const response = NextResponse.json({
      message: {
        role: 'assistant',
        content: contentWithFollowUps,
        references: payload.references,
      },
      session: updatedState,
    });

    response.cookies.set(COOKIE_NAME, sessionId, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: 'Terjadi kendala saat memproses pertanyaan. Silakan coba lagi.' },
      { status: 500 }
    );
  }
}
