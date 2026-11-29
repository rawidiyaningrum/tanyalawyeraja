import { LEGAL_KNOWLEDGE, findKnowledgeByArea, type KnowledgeEntry } from './legal-knowledge';
import type { AssistantPayload, IntakeProfile, LegalReference } from './types';

const AREA_HINTS: Record<string, string[]> = {
  Ketenagakerjaan: ['kerja', 'karyawan', 'phk', 'upah', 'gaji', 'buruh', 'kontrak kerja', 'pesangon'],
  Korporasi: ['pt', 'perseroan', 'saham', 'direksi', 'rups', 'investor', 'akuisisi', 'anggaran dasar'],
  'Kontrak & Perjanjian': ['perjanjian', 'kontrak', 'wanprestasi', 'utang', 'tagihan', 'somasi', 'denda'],
  'Keluarga & Waris': ['cerai', 'waris', 'perkawinan', 'harta bersama', 'hak asuh', 'ahli waris'],
  'Properti & Pertanahan': ['tanah', 'sertifikat', 'properti', 'jual beli', 'sewa', 'shm', 'ppjb'],
  'Data & Teknologi': ['data pribadi', 'pdp', 'ite', 'medsos', 'online', 'hack', 'konten', 'privasi'],
  'Perlindungan Konsumen': ['konsumen', 'refund', 'garansi', 'barang', 'marketplace', 'beli'],
  'Pidana & Pelaporan': ['pidana', 'polisi', 'laporan', 'penipuan', 'tersangka', 'praperadilan'],
  'Kepailitan & Utang': ['pailit', 'pkpu', 'kreditur', 'debitor', 'tagihan', 'kredit'],
};

export function detectArea(text: string): KnowledgeEntry {
  const lower = text.toLowerCase();
  let best: KnowledgeEntry = LEGAL_KNOWLEDGE[LEGAL_KNOWLEDGE.length - 1];
  let bestScore = 0;

  for (const entry of LEGAL_KNOWLEDGE) {
    let score = 0;
    for (const keyword of entry.keywords) {
      if (lower.includes(keyword)) {
        score += keyword.length > 6 ? 2 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  if (bestScore === 0) {
    const fallbackArea = Object.entries(AREA_HINTS).find(([, hints]) =>
      hints.some((hint) => lower.includes(hint))
    )?.[0];
    if (fallbackArea) {
      const entry = LEGAL_KNOWLEDGE.find((item) => item.area.startsWith(fallbackArea));
      if (entry) return entry;
    }
  }

  return best;
}

export function analyzeIntake(userMessages: string[]): IntakeProfile {
  const combined = userMessages.join(' ').trim();
  const entry = detectArea(combined);

  const urgencySignals = [
    'ditahan', 'penahanan', 'sidang', 'besok', 'hari ini', 'tenggat', 'deadline',
    'jatuh tempo', 'dipanggil', 'panggilan', 'kebocoran', 'diblokir', 'disita',
    'gugatan', 'somasi', 'phk', 'habis kontrak', 'segera',
  ];
  const lower = combined.toLowerCase();
  const urgencyScore = urgencySignals.filter((word) => lower.includes(word)).length;

  const facts = extractFacts(combined);
  const question = userMessages[userMessages.length - 1] || combined;

  return {
    legalArea: entry.area,
    urgency: urgencyScore >= 2 ? 'tinggi' : urgencyScore === 1 ? 'sedang' : 'rendah',
    facts,
    question: question.slice(0, 400),
  };
}

function extractFacts(text: string): string[] {
  const sentences = text
    .split(/(?<=[.!?])\s+|\n+/)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence.length > 18);

  const factSignals = [
    /\b\d{1,2}[\/\-. ]\d{1,2}[\/\-. ]\d{2,4}\b/,
    /\b(20\d{2})\b/,
    /rp\.?\s?\d/,
    /\b(januari|februari|maret|april|mei|juni|juli|agustus|september|oktober|november|desember)\b/i,
    /\b(perjanjian|kontrak|surat|sertifikat|akta|tagihan|utang|gaji|upah|tanah|saham)\b/i,
  ];

  const facts = sentences.filter((sentence) =>
    factSignals.some((signal) => signal.test(sentence))
  );

  return (facts.length > 0 ? facts : sentences).slice(0, 4).map((fact) => fact.slice(0, 240));
}

function renderReferenceList(references: LegalReference[]): string {
  return references
    .map((ref) => `• ${ref.title} — ${ref.article}. ${ref.note}`)
    .join('\n');
}

function composeFallbackContent(
  entry: KnowledgeEntry,
  intake: IntakeProfile,
  userMessages: string[]
): string {
  const turn = userMessages.filter(Boolean).length;
  const isEarlyTurn = turn <= 1;
  const selectedConsiderations = entry.considerations.slice(0, isEarlyTurn ? 2 : 3);
  const selectedSteps = entry.steps.slice(0, 3);

  const lines: string[] = [];

  lines.push(
    `Dari uraian Anda, persoalan ini paling dekat dengan bidang **${entry.area}**. ${entry.opening}`
  );

  if (intake.facts.length > 0) {
    lines.push(
      `**Hal yang tampak relevan dari cerita Anda**\n${intake.facts
        .map((fact) => `• ${fact}`)
        .join('\n')}`
    );
  }

  lines.push(
    `**Pertimbangan hukum awal**\n${selectedConsiderations
      .map((item, index) => `${index + 1}. ${item}`)
      .join('\n')}`
  );

  lines.push(
    `**Dasar hukum yang dapat Anda baca**\n${renderReferenceList(entry.references.slice(0, 3))}`
  );

  lines.push(
    `**Langkah yang lazim dipertimbangkan**\n${selectedSteps
      .map((step, index) => `${index + 1}. ${step}`)
      .join('\n')}`
  );

  lines.push(
    'Catatan: uraian di atas adalah informasi hukum umum berdasarkan peraturan yang berlaku, bukan nasihat hukum yang mengikat. Penilaian atas perkara Anda memerlukan pemeriksaan dokumen dan fakta secara langsung oleh advokat berizin.'
  );

  return lines.join('\n\n');
}

function buildFollowUps(entry: KnowledgeEntry, intake: IntakeProfile): string[] {
  const base = entry.questions.slice(0, 3);
  if (intake.urgency === 'tinggi') {
    return [
      'Adakah tenggat atau panggilan resmi yang harus segera ditanggapi?',
      ...base.slice(0, 2),
    ];
  }
  return base;
}

function fallbackPayload(userMessages: string[]): AssistantPayload {
  const intake = analyzeIntake(userMessages);
  const entry = findKnowledgeByArea(intake.legalArea);
  return {
    content: composeFallbackContent(entry, intake, userMessages),
    references: entry.references.slice(0, 4),
    intake,
    followUpQuestions: buildFollowUps(entry, intake),
  };
}

// ---------------------------------------------------------------------------
// Optional LLM providers. The engine always degrades gracefully to the
// statutory knowledge base above when no provider is configured or a call fails.
// ---------------------------------------------------------------------------

const SYSTEM_PROMPT = `Anda adalah "Advokat AI" dari Kusuma Nusantara Law Office, kantor hukum di Jakarta Selatan.

Peran Anda: membantu pengguna memahami persoalan hukumnya secara awal dengan merujuk pada peraturan perundang-undangan Indonesia yang resmi. Anda BUKAN advokat yang mewakili pengguna dan jawaban Anda BUKAN nasihat hukum yang mengikat.

Aturan wajib:
1. Gunakan bahasa Indonesia yang tenang, jelas, dan manusiawi. Hindari gaya berlebihan, jangan memakai emoji.
2. Sebutkan dasar hukum yang relevan (nama peraturan dan pasal) hanya jika Anda yakin. Jangan mengarang nomor pasal. Bila ragu, nyatakan bahwa perlu pemeriksaan lebih lanjut.
3. Jangan menyatakan kemenangan, jaminan hasil, atau kesimpulan mengikat.
4. Selalu tegaskan bahwa ini informasi hukum umum dan menyarankan konsultasi dengan advokat berizin untuk penilaian perkara.
5. Jangan meminta data sensitif yang tidak diperlukan (NIK, nomor rekening, dokumen rahasia).
6. Jika pengguna berada dalam situasi mendesak (penahanan, tenggat sidang, kebocoran data), sarankan segera menghubungi advokat.
7. Maksimal sekitar 280 kata. Gunakan penanda **tebal** untuk judul bagian dan baris yang dimulai dengan "• " untuk daftar.

Keluarkan HANYA JSON valid dengan struktur:
{
  "content": "jawaban lengkap dalam bahasa Indonesia",
  "references": [{"title": "nama peraturan", "article": "pasal", "note": "kaitan singkat", "source": "penerbit resmi", "url": "https://jdih.go.id"}],
  "intake": {"legalArea": "bidang hukum", "urgency": "rendah|sedang|tinggi", "facts": ["fakta kunci"], "question": "inti pertanyaan pengguna"},
  "followUpQuestions": ["pertanyaan klarifikasi"]
}`;

function sanitizePayload(raw: any, fallback: AssistantPayload): AssistantPayload {
  if (!raw || typeof raw !== 'object') return fallback;

  const content = typeof raw.content === 'string' && raw.content.trim().length > 40
    ? raw.content.trim()
    : fallback.content;

  const references = Array.isArray(raw.references)
    ? raw.references
        .filter((ref: any) => ref && typeof ref.title === 'string')
        .slice(0, 5)
        .map((ref: any) => ({
          title: String(ref.title).slice(0, 220),
          article: String(ref.article || '').slice(0, 120),
          note: String(ref.note || '').slice(0, 320),
          source: String(ref.source || 'JDIH BPK RI').slice(0, 160),
          url: typeof ref.url === 'string' && ref.url.startsWith('http') ? ref.url : 'https://jdih.go.id',
        }))
    : fallback.references;

  const intake = raw.intake && typeof raw.intake === 'object'
    ? {
        legalArea: String(raw.intake.legalArea || fallback.intake.legalArea).slice(0, 80),
        urgency: ['rendah', 'sedang', 'tinggi'].includes(raw.intake.urgency)
          ? raw.intake.urgency
          : fallback.intake.urgency,
        facts: Array.isArray(raw.intake.facts)
          ? raw.intake.facts.slice(0, 4).map((fact: any) => String(fact).slice(0, 240))
          : fallback.intake.facts,
        question: String(raw.intake.question || fallback.intake.question).slice(0, 400),
      }
    : fallback.intake;

  const followUpQuestions = Array.isArray(raw.followUpQuestions)
    ? raw.followUpQuestions.filter((q: any) => typeof q === 'string').slice(0, 4)
    : fallback.followUpQuestions;

  return {
    content,
    references: references.length > 0 ? references : fallback.references,
    intake,
    followUpQuestions,
  };
}

function extractJson(text: string): any | null {
  try {
    return JSON.parse(text);
  } catch {
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) return null;
    try {
      return JSON.parse(match[0]);
    } catch {
      return null;
    }
  }
}

async function callOpenAiCompatible(
  baseUrl: string,
  apiKey: string,
  model: string,
  userMessages: string[]
): Promise<AssistantPayload | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25000);

  try {
    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.2,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...userMessages.map((content) => ({ role: 'user', content })),
        ],
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      console.warn('LLM provider responded with', response.status);
      return null;
    }

    const data = await response.json();
    const text = data?.choices?.[0]?.message?.content;
    if (!text) return null;
    return extractJson(text);
  } catch (error: any) {
    console.warn('LLM provider call failed:', error?.message);
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

async function callGemini(apiKey: string, userMessages: string[]): Promise<AssistantPayload | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25000);

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents: userMessages.map((content) => ({
            role: 'user',
            parts: [{ text: content }],
          })),
          generationConfig: {
            temperature: 0.2,
            responseMimeType: 'application/json',
          },
        }),
        signal: controller.signal,
      }
    );

    if (!response.ok) return null;
    const data = await response.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) return null;
    return extractJson(text);
  } catch (error: any) {
    console.warn('Gemini call failed:', error?.message);
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export async function generateLegalResponse(userMessages: string[]): Promise<AssistantPayload> {
  const fallback = fallbackPayload(userMessages);

  const openAiKey = process.env.OPENAI_API_KEY;
  const groqKey = process.env.GROQ_API_KEY;
  const geminiKey = process.env.GEMINI_API_KEY;

  let raw: any = null;

  if (openAiKey) {
    raw = await callOpenAiCompatible(
      'https://api.openai.com/v1',
      openAiKey,
      process.env.OPENAI_MODEL || 'gpt-4o-mini',
      userMessages
    );
  }

  if (!raw && groqKey) {
    raw = await callOpenAiCompatible(
      'https://api.groq.com/openai/v1',
      groqKey,
      process.env.GROQ_MODEL || 'llama-3.3-70b-versatile',
      userMessages
    );
  }

  if (!raw && geminiKey) {
    raw = await callGemini(geminiKey, userMessages);
  }

  if (!raw) return fallback;
  return sanitizePayload(raw, fallback);
}

export function buildCaseBrief(input: {
  legalArea: string;
  facts: string[];
  urgency: string;
  summary?: string;
}): string {
  const facts = input.facts.length > 0 ? input.facts.map((fact) => `• ${fact}`).join('\n') : '• Belum ada fakta terperinci.';
  return [
    `Bidang: ${input.legalArea}`,
    `Tingkat urgensi awal: ${input.urgency}`,
    '',
    'Fakta yang tercatat:',
    facts,
    '',
    input.summary ? `Catatan: ${input.summary}` : '',
    'Ringkasan ini disusun dari percakapan dengan Advokat AI dan belum diverifikasi oleh advokat.',
  ].join('\n');
}
