import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer, preview } from 'vite';

for (const mode of ['dev', 'preview']) {
  test(mode + ' contact endpoint', async t => {
    const fetchLocal = globalThis.fetch;
    let reject = false;
    let payload;
    t.mock.method(globalThis, 'fetch', async (url, init) => {
      assert.equal(String(url), 'https://api.resend.com/emails');
      payload = JSON.parse(init.body);
      if (reject) return Response.json({ message: 'rejected' }, { status: 422 });
      return Response.json({ id: 'simulated' });
    });
    const valid = { name: 'Test', email: 'test@example.org', message: 'One & two\n<details>' };
    for (const configured of [false, true]) {
      process.env.RESEND_API_KEY = configured ? 'fake' : '';
      process.env.RESEND_FROM_EMAIL = configured ? 'test@example.org' : '';
      const options = { host: '127.0.0.1', port: 0 };
      const server = mode === 'dev'
        ? await (await createServer({ server: options, optimizeDeps: { noDiscovery: true, include: [] } })).listen()
        : await preview({ preview: options });
      try {
        const endpoint = server.resolvedUrls.local[0] + 'api/send';
        const post = body => fetchLocal(endpoint, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        });
        if (!configured) {
          assert.equal((await post(valid)).status, 503);
          continue;
        }
        assert.equal((await fetchLocal(endpoint)).status, 405);
        for (const invalid of [{ email: 'bad' }, { name: ' ' }, { message: null }]) {
          assert.equal((await post({ ...valid, ...invalid })).status, 400);
        }
        assert.equal(payload, undefined);
        const response = await post(valid);
        assert.equal(response.status, 200);
        assert.deepEqual(await response.json(), { success: true, id: 'simulated' });
        assert.equal(payload.reply_to, valid.email);
        assert.ok(payload.text.endsWith(valid.message));
        assert.ok(payload.text.includes(valid.name));
        assert.ok(payload.text.includes(valid.email));
        assert.equal(payload.html, undefined);
        reject = true;
        assert.equal((await post(valid)).status, 502);
      } finally {
        await server.close();
      }
    }
  });
}
