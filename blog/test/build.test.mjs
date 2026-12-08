// Builds each fixture folder and checks the generated site.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

function build(name) {
  const out = mkdtempSync(join(tmpdir(), 'blog-'));
  const env = { ...process.env, POSTS_DIR: `./test/fixtures/${name}`, OUT_DIR: out };
  const run = (cmd, ...args) => spawnSync('npx', [cmd, ...args], { cwd: join(import.meta.dirname, '..'), env, encoding: 'utf8' });
  const astro = run('astro', 'build', '--force');
  const log = astro.stdout + astro.stderr;
  if (astro.status) return { ok: false, log };
  const search = run('pagefind', '--site', out);
  return { ok: search.status === 0, log: log + search.stdout + search.stderr, out, read: f => readFileSync(join(out, f), 'utf8') };
}

test('good posts', () => {
  const { ok, log, out, read } = build('good');
  assert.ok(ok, log);

  const list = read('index.html');
  assert.ok(list.indexOf('Short news') < list.indexOf('Plugins &amp;'), 'newest first');

  const post = read('first/index.html');
  assert.match(post, /<h1[^>]*>Plugins &amp; (&quot;|&#34;|")flows(&quot;|&#34;|") &lt;compared/);
  assert.match(post, /rel="canonical" href="https:\/\/anwarluck\.github\.io\/blog\/first\/"/);
  assert.match(post, /property="og:image" content="https:\/\/anwarluck\.github\.io\/blog\/share\.png"/);
  assert.match(post, /10 Jan 2026/);
  assert.match(post, /On this page/);
  assert.match(post, /Read the source/);
  assert.match(post, /Related posts/);
  assert.match(post, /wa\.me\/\?text=Plugins%20%26%20%22flows%22%20%3Ccompared%3E%20https%3A%2F%2Fanwarluck/);
  const ld = JSON.parse(post.match(/application\/ld\+json">(.*?)<\/script>/s)[1]);
  assert.equal(ld.headline, 'Plugins & "flows" <compared>');

  assert.doesNotMatch(read('second/index.html'), /On this page/);
  assert.match(read('second/index.html'), /Updated/);

  assert.equal(list.match(/class="thumb"/g).length, 1, 'thumbnail only for the post with a cover');
  const pics = read('second/index.html');
  assert.match(pics, /Image: Contoso/);
  assert.match(pics, /<img[^>]*alt="A form in Dynamics 365"/);
  const files = [...pics.matchAll(/(?:src|content)="(?:https:\/\/anwarluck\.github\.io)?\/blog\/(_astro\/[^"]+\.(?:webp|png))"/g)].map(m => m[1]);
  assert.ok(files.length >= 3, 'cover, share image and inline picture');
  files.forEach(f => assert.ok(existsSync(join(out, f)), f));

  assert.match(read('rss.xml'), /<link>https:\/\/anwarluck\.github\.io\/blog\/first\/<\/link>/);
  assert.match(read('rss.xml'), /Plugins &amp; /);
  assert.ok(existsSync(join(out, 'tags/ai/index.html')));
  assert.match(read('tags/index.html'), />Constructor \(1\)</);
  assert.ok(existsSync(join(out, 'share.png')));

  assert.ok(!existsSync(join(out, 'hidden')) && !existsSync(join(out, 'tags/draft-only-tag')));
  for (const f of readdirSync(out, { recursive: true }).filter(f => /\.(html|xml|js)$/.test(f))) {
    assert.doesNotMatch(read(f), /SECRETDRAFT|draft-only-tag/, f);
  }
});

test('no published posts still builds', () => {
  const { ok, log, read } = build('empty');
  assert.ok(ok, log);
  assert.match(read('index.html'), /The first post is on its way/);
});

test('missing title fails', () => {
  const { ok, log } = build('no-title');
  assert.ok(!ok);
  assert.match(log, /title/);
});

test('blank date fails', () => {
  const { ok, log } = build('blank-date');
  assert.ok(!ok);
  assert.match(log, /date/);
});

test('source must be a web link', () => {
  const { ok, log } = build('bad-source');
  assert.ok(!ok);
  assert.match(log, /source/);
});
