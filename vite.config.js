import { defineConfig, loadEnv } from 'vite';
import contactHandler from './api/contact.js';

function localContactApi() {
  const install = (server) => {
    server.middlewares.use('/api/contact', async (request, response) => {
      response.status = (code) => {
        response.statusCode = code;
        return response;
      };
      response.json = (body) => {
        response.setHeader('Content-Type', 'application/json');
        response.end(JSON.stringify(body));
      };

      try {
        if (request.method === 'POST') {
          let body = '';
          for await (const chunk of request) body += chunk;
          request.body = JSON.parse(body || '{}');
        }
      } catch {
        return response.status(400).json({ ok: false, error: 'Invalid request body' });
      }
      return contactHandler(request, response);
    });
  };

  return { name: 'local-contact-api', configureServer: install, configurePreviewServer: install };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  for (const key of ['RESEND_API_KEY', 'CONTACT_TO_EMAIL', 'CONTACT_FROM_EMAIL']) {
    if (!process.env[key] && env[key]) process.env[key] = env[key];
  }
  return { plugins: [localContactApi()] };
});
