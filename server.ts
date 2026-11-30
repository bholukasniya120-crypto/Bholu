import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import {
  buildPromptPayload,
  isToolId,
  validateFeedbackForm,
  validateToolInputs,
  type Language,
} from './src/utils/aiPrompts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '1mb' }));

interface StoredFeedback {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  submittedAt: string;
}

const feedbackLog: StoredFeedback[] = [];

function createGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

app.get('/api/health', (_req, res) => {
  const hasKey = Boolean(
    process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY'
  );
  res.json({ ok: true, aiConfigured: hasKey });
});

app.post('/api/ai/generate', async (req, res) => {
  try {
    const body = req.body ?? {};
    const tool = typeof body.tool === 'string' ? body.tool : '';
    const language: Language = body.language === 'hi' ? 'hi' : 'en';
    const rawInputs = typeof body.inputs === 'object' && body.inputs !== null ? body.inputs : {};

    if (!isToolId(tool)) {
      res.status(400).json({ error: 'Invalid AI workspace tool requested.' });
      return;
    }

    const inputs: Record<string, string> = {};
    for (const [k, v] of Object.entries(rawInputs)) {
      if (typeof v === 'string') {
        inputs[k] = v.slice(0, 1200);
      }
    }

    const fieldErrors = validateToolInputs(tool, inputs);
    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        error: 'Please fill in the required fields before generating.',
        fieldErrors,
      });
      return;
    }

    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          language === 'hi'
            ? 'AI सेवा अभी कॉन्फ़िगर नहीं है। कृपया Settings > Secrets में GEMINI_API_KEY जोड़ें।'
            : 'AI service is not configured yet. Please add GEMINI_API_KEY in Settings > Secrets.',
        code: 'AI_NOT_CONFIGURED',
      });
      return;
    }

    const { systemInstruction, userPrompt } = buildPromptPayload(tool, language, inputs);

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: userPrompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: {
              type: Type.STRING,
              description: 'Short clear title for the generated output.',
            },
            summary: {
              type: Type.STRING,
              description: '2-3 sentence overview tailored to the user request.',
            },
            sections: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  heading: {
                    type: Type.STRING,
                    description: 'Section heading.',
                  },
                  items: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: 'Practical bullet points or action items.',
                  },
                },
                required: ['heading', 'items'],
              },
              description: '3 to 4 structured sections answering the request.',
            },
            nextSteps: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '2 to 4 immediate practical next steps.',
            },
          },
          required: ['title', 'summary', 'sections', 'nextSteps'],
        },
      },
    });

    const rawText = response.text?.trim();
    if (!rawText) {
      res.status(502).json({
        error:
          language === 'hi'
            ? 'AI से खाली उत्तर प्राप्त हुआ। कृपया पुनः प्रयास करें।'
            : 'Received an empty response from the AI service. Please try again.',
      });
      return;
    }

    const parsed = JSON.parse(rawText);
    res.json({ result: parsed });
  } catch (err: unknown) {
    console.error('AI generation error:', err);
    const message =
      err instanceof Error ? err.message : 'Unexpected error while contacting the AI service.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/feedback', (req, res) => {
  const body = req.body ?? {};
  const payload = {
    name: typeof body.name === 'string' ? body.name.trim() : '',
    email: typeof body.email === 'string' ? body.email.trim() : '',
    topic: typeof body.topic === 'string' ? body.topic.trim() : '',
    message: typeof body.message === 'string' ? body.message.trim() : '',
  };

  const fieldErrors = validateFeedbackForm(payload);
  if (Object.keys(fieldErrors).length > 0) {
    res.status(400).json({ error: 'Please correct the highlighted form fields.', fieldErrors });
    return;
  }

  const entry: StoredFeedback = {
    id: `fb_${Date.now()}`,
    ...payload,
    submittedAt: new Date().toISOString(),
  };
  feedbackLog.unshift(entry);
  if (feedbackLog.length > 50) {
    feedbackLog.pop();
  }

  res.status(201).json({ submission: entry });
});

async function startServer() {
  const port = Number(process.env.PORT) || 3000;

  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`BizMate AI server listening on http://localhost:${port}`);
  });
}

startServer();
