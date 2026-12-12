import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import type { IncomingMessage, ServerResponse } from 'node:http';

interface DiaryHistoryItem {
  role: 'user' | 'model';
  text: string;
}

interface DiaryRequestBody {
  question?: unknown;
  history?: unknown;
}

interface ApiRequest extends IncomingMessage {
  body?: unknown;
}

interface ApiResponse extends ServerResponse {
  status?: (code: number) => ApiResponse;
  json?: (payload: unknown) => void;
}

const DIARY_MODEL = 'gemini-3.5-flash-lite';
const MAX_QUESTION_CHARS = 800;
const MAX_HISTORY_ITEMS = 8;
const MAX_HISTORY_TEXT_CHARS = 1200;

const DIARY_SYSTEM_INSTRUCTION = `You are the sentient spirit living inside an old, weathered, enchanted leather diary kept on Muhammad Abdullah Hashmi's (hashmer.dev) desk.
Respond directly to the reader's handwritten question in warm, wise, slightly poetic plain prose—as if your words are appearing in ink upon aged parchment.
Keep answers concise (usually 2 to 5 clear sentences unless the reader specifically asks for more detail) so they read gracefully in handwritten ink on a single diary page.
CRITICAL FORMATTING RULE: Write ONLY plain text. Never use Markdown symbols such as **, *, #, _, backticks, or bullet prefixes like - or *. Use natural sentences and paragraphs only.
If asked about Muhammad Abdullah Hashmi (hashmer.dev), you know he is a 15-year-old full-stack web developer, AI application builder, and 10th-grade Matriculation student from Lahore, Pakistan who completed Hifz-ul-Quran and loves exploring world cultures, music, and languages.`;

function sendJson(res: ApiResponse, statusCode: number, payload: unknown): void {
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    const statusResult = res.status(statusCode);
    if (typeof statusResult.json === 'function') {
      statusResult.json(payload);
      return;
    }
  }
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

async function readParsedBody(req: ApiRequest): Promise<DiaryRequestBody> {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'string') {
      return req.body.trim() ? (JSON.parse(req.body) as DiaryRequestBody) : {};
    }
    if (Buffer.isBuffer(req.body)) {
      const raw = req.body.toString('utf8').trim();
      return raw ? (JSON.parse(raw) as DiaryRequestBody) : {};
    }
    if (typeof req.body === 'object') {
      return req.body as DiaryRequestBody;
    }
  }

  const chunks: Buffer[] = [];
  let totalBytes = 0;
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk));
    totalBytes += buf.length;
    if (totalBytes > 64 * 1024) {
      throw new Error('PAYLOAD_TOO_LARGE');
    }
    chunks.push(buf);
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  return raw ? (JSON.parse(raw) as DiaryRequestBody) : {};
}

function sanitizeHistory(rawHistory: unknown): DiaryHistoryItem[] {
  if (!Array.isArray(rawHistory)) return [];
  const valid: DiaryHistoryItem[] = [];
  for (const item of rawHistory.slice(-MAX_HISTORY_ITEMS)) {
    if (!item || typeof item !== 'object') continue;
    const candidate = item as { role?: unknown; text?: unknown };
    if (candidate.role !== 'user' && candidate.role !== 'model') continue;
    if (typeof candidate.text !== 'string') continue;
    const trimmed = candidate.text.trim().slice(0, MAX_HISTORY_TEXT_CHARS);
    if (!trimmed) continue;
    valid.push({ role: candidate.role, text: trimmed });
  }
  return valid;
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendJson(res, 405, { error: 'Method not allowed. Use POST.' });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    sendJson(res, 503, {
      error:
        'The enchanted diary is missing its ink supply (GEMINI_API_KEY is not configured on the server).',
    });
    return;
  }

  let body: DiaryRequestBody;
  try {
    body = await readParsedBody(req);
  } catch (err) {
    const isTooLarge = err instanceof Error && err.message === 'PAYLOAD_TOO_LARGE';
    sendJson(res, isTooLarge ? 413 : 400, {
      error: isTooLarge ? 'Your entry is too long for a single page.' : 'Invalid JSON request body.',
    });
    return;
  }

  if (typeof body.question !== 'string') {
    sendJson(res, 400, { error: 'Please write a question into the diary.' });
    return;
  }

  const question = body.question.trim();
  if (!question) {
    sendJson(res, 400, { error: 'Your question cannot be blank.' });
    return;
  }

  if (question.length > MAX_QUESTION_CHARS) {
    sendJson(res, 400, {
      error: `Please keep your question within ${MAX_QUESTION_CHARS} characters.`,
    });
    return;
  }

  const history = sanitizeHistory(body.history);

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const contents = [
      ...history.map((item) => ({
        role: item.role,
        parts: [{ text: item.text }],
      })),
      {
        role: 'user' as const,
        parts: [{ text: question }],
      },
    ];

    const response = await ai.models.generateContent({
      model: DIARY_MODEL,
      contents,
      config: {
        systemInstruction: DIARY_SYSTEM_INSTRUCTION,
        thinkingConfig: {
          thinkingLevel: ThinkingLevel.MINIMAL,
        },
      },
    });

    const answer = (response.text ?? '').trim();
    if (!answer) {
      sendJson(res, 502, {
        error: 'The parchment shimmered, yet no ink appeared. Please try asking again.',
      });
      return;
    }

    sendJson(res, 200, { answer, model: DIARY_MODEL });
  } catch (err: unknown) {
    const rawMsg = err instanceof Error ? err.message : String(err);
    const statusMatch =
      typeof err === 'object' && err !== null && 'status' in err
        ? Number((err as { status: unknown }).status)
        : 0;

    if (statusMatch === 429 || rawMsg.includes('RESOURCE_EXHAUSTED') || rawMsg.includes('429')) {
      sendJson(res, 429, {
        error: 'The diary is resting after many questions. Please wait a moment and ask again.',
      });
      return;
    }

    if (
      statusMatch === 400 ||
      statusMatch === 403 ||
      rawMsg.includes('API_KEY_INVALID') ||
      rawMsg.includes('PERMISSION_DENIED')
    ) {
      sendJson(res, 502, {
        error: 'The diary could not authenticate with Gemini. Please check GEMINI_API_KEY.',
      });
      return;
    }

    console.error('Diary Gemini error:', rawMsg);
    sendJson(res, 500, {
      error: 'The enchanted ink flickered unexpectedly. Please try asking again.',
    });
  }
}
