import test from 'node:test';
import assert from 'node:assert/strict';
import handler from '../api/contact.js';

function responseStub() {
  return {
    statusCode: 200,
    status(code) { this.statusCode = code; return this; },
    setHeader() {},
    json(body) { this.body = body; return this; },
  };
}

test('contact sends the inquiry through Resend', async (t) => {
  const env = { RESEND_API_KEY: 'test-key', CONTACT_TO_EMAIL: 'to@example.com', CONTACT_FROM_EMAIL: 'from@example.com' };
  const previous = Object.fromEntries(Object.keys(env).map((key) => [key, process.env[key]]));
  Object.assign(process.env, env);
  t.after(() => {
    for (const [key, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  });
  let sent;
  t.mock.method(globalThis, 'fetch', async (_url, options) => {
    sent = JSON.parse(options.body);
    return { ok: true, json: async () => ({ id: 'test-message' }) };
  });
  const response = responseStub();
  await handler({ method: 'POST', body: { name: 'Visitor', email: 'visitor@example.com', subject: 'Inquiry', message: 'Hello' } }, response);
  assert.equal(response.statusCode, 200);
  assert.equal(response.body.messageId, 'test-message');
  assert.equal(sent.to, 'to@example.com');
  assert.equal(sent.reply_to, 'visitor@example.com');
  assert.match(sent.text, /Hello/);

  const invalid = responseStub();
  await handler({ method: 'POST', body: { name: 'Visitor' } }, invalid);
  assert.equal(invalid.statusCode, 400);
});

test('contact only accepts POST', async () => {
  const response = responseStub();
  await handler({ method: 'GET' }, response);
  assert.equal(response.statusCode, 405);
});
