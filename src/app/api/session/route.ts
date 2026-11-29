import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { ensureSession, getMessages, getSessionState, newSessionId } from '@/lib/session-store';

export const dynamic = 'force-dynamic';

const COOKIE_NAME = 'kn_session';
const COOKIE_MAX_AGE = 60 * 60 * 24 * 7;

function cookieOptions() {
  return {
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: COOKIE_MAX_AGE,
  };
}

export async function GET() {
  try {
    const store = cookies();
    let sessionId = store.get(COOKIE_NAME)?.value;

    if (!sessionId || sessionId.length < 16) {
      sessionId = newSessionId();
    }

    await ensureSession(sessionId);
    const [state, messages] = await Promise.all([getSessionState(sessionId), getMessages(sessionId)]);

    const response = NextResponse.json({
      session: state,
      messages,
    });
    response.cookies.set(COOKIE_NAME, sessionId, cookieOptions());
    return response;
  } catch (error) {
    console.error('Session GET error:', error);
    return NextResponse.json({ error: 'Sesi tidak dapat dimuat.' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const sessionId = newSessionId();
    await ensureSession(sessionId);

    const response = NextResponse.json({
      session: {
        sessionId,
        turnsUsed: 0,
        maxTurns: 6,
        limitReached: false,
        summary: '',
        intake: null,
      },
      messages: [],
    });
    response.cookies.set(COOKIE_NAME, sessionId, cookieOptions());
    return response;
  } catch (error) {
    console.error('Session POST error:', error);
    return NextResponse.json({ error: 'Sesi baru tidak dapat dibuat.' }, { status: 500 });
  }
}
