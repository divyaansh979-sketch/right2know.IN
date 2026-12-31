import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { handleAiRequest } from './functions/_lib/ai.js';

const MAX_BODY_BYTES = 65536;

function aiApiMiddleware() {
  const handler = async (req, res, next) => {
    const urlPath = (req.url || '').split('?')[0];
    if (urlPath !== '/api/ai') return next();

    const sendJson = (status, payload) => {
      res.statusCode = status;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store');
      res.end(JSON.stringify(payload));
    };

    if (req.method !== 'POST') {
      return sendJson(405, { error: 'Method not allowed' });
    }

    try {
      const chunks = [];
      let totalBytes = 0;
      for await (const chunk of req) {
        totalBytes += chunk.length;
        if (totalBytes > MAX_BODY_BYTES) {
          return sendJson(413, { error: 'Request payload is too large.' });
        }
        chunks.push(chunk);
      }

      const rawBody = Buffer.concat(chunks).toString('utf8');
      let body = {};
      try {
        body = rawBody ? JSON.parse(rawBody) : {};
      } catch {
        return sendJson(400, { error: 'Invalid JSON request body.' });
      }

      const { status, payload } = await handleAiRequest({
        method: 'POST',
        body,
        apiKey: process.env.GEMINI_API_KEY,
      });

      return sendJson(status, payload);
    } catch {
      return sendJson(500, { error: 'AI request failed.' });
    }
  };

  return {
    name: 'right2know-api-ai',
    configureServer(server) {
      server.middlewares.use(handler);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handler);
    },
  };
}

export default defineConfig({
  plugins: [react(), aiApiMiddleware()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  },
});