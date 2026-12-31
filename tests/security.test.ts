import assert from 'node:assert/strict';
import test from 'node:test';

import { GET as getSecurityTxt } from '@/app/.well-known/security.txt/route';
import manifest from '@/app/manifest';
import { contentSecurityPolicy, securityHeaders } from '@/lib/security-headers';

test('baseline security headers use report-only CSP during rollout', () => {
  const headers = new Map(securityHeaders.map(({ key, value }) => [key, value]));
  assert.equal(headers.get('X-Content-Type-Options'), 'nosniff');
  assert.equal(headers.get('X-Frame-Options'), 'DENY');
  assert.equal(headers.get('Referrer-Policy'), 'strict-origin-when-cross-origin');
  assert.equal(headers.get('Content-Security-Policy-Report-Only'), contentSecurityPolicy);
  assert.match(contentSecurityPolicy, /object-src 'none'/);
  assert.match(contentSecurityPolicy, /frame-ancestors 'none'/);
  assert.match(contentSecurityPolicy, /form-action 'self'/);
});

test('security.txt declares contact, canonical URL, languages, and a future expiry', async () => {
  const response = getSecurityTxt();
  const body = await response.text();
  const expires = body.match(/^Expires: (.+)$/m)?.[1];

  assert.equal(response.headers.get('content-type'), 'text/plain; charset=utf-8');
  assert.match(body, /^Contact: mailto:contact@rstride\.fr$/m);
  assert.match(body, /^Preferred-Languages: fr, en$/m);
  assert.match(body, /^Canonical: https:\/\/rstride\.fr\/\.well-known\/security\.txt$/m);
  assert.ok(expires && Date.parse(expires) > Date.now());
});

test('web manifest exposes branded standalone icons', () => {
  const value = manifest();
  assert.equal(value.display, 'standalone');
  assert.equal(value.theme_color, '#f9fafc');
  assert.equal(value.background_color, value.theme_color);
  assert.deepEqual(value.icons?.map(({ src }) => src), ['/icon-192.png', '/icon-512.png']);
});

test('only the KFS document can be embedded and use the local WebAssembly emulator', async () => {
  const { default: config } = await import('../next.config');
  const rules = await config.headers?.() ?? [];
  const overrides = (path: string) => new Map(
    rules.filter(({ source }) => source === path).flatMap(({ headers }) => headers.map(({ key, value }) => [key, value] as const)),
  );
  for (const slug of ['/projects/kfs', '/en/projects/kfs']) {
    assert.match(overrides(slug).get('Content-Security-Policy-Report-Only') ?? '', /frame-src 'self'/);
  }
  const demo = overrides('/demos/kfs/index.html');
  assert.equal(demo.get('X-Frame-Options'), 'SAMEORIGIN');
  const policy = demo.get('Content-Security-Policy') ?? '';
  assert.match(policy, /frame-ancestors 'self'/);
  assert.match(policy, /script-src 'self' 'wasm-unsafe-eval'/);
  assert.match(policy, /worker-src blob:/);
  assert.doesNotMatch(policy, /'unsafe-eval'/);
  assert.match(contentSecurityPolicy, /frame-src 'none'/);
  assert.doesNotMatch(contentSecurityPolicy, /wasm-unsafe-eval|blob:/);
});
