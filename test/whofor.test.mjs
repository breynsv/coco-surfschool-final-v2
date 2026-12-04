import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = dirname(dirname(fileURLToPath(import.meta.url)));
const LESSONS = { fr: 'cours-de-surf', nl: 'surflessen', de: 'surfkurse', en: 'surf-lessons', es: 'clases-de-surf' };
const FAQ = { fr: 'questions-frequentes', nl: 'veelgestelde-vragen', de: 'haeufige-fragen', en: 'faq', es: 'preguntas-frecuentes' };
const LANGS = Object.keys(LESSONS);

// What each language's "who is it for" block must say, as plain on-page text.
const TERMS = {
  fr: ['débutants', 'avancés', 'enfants', 'adultes', 'familles', 'cours privés', 'à partir de 6 ans', 'vidéo'],
  nl: ['beginners', 'gevorderden', 'kinderen', 'volwassenen', 'gezinnen', 'privélessen', 'vanaf 6 jaar', 'video'],
  de: ['Anfänger', 'Fortgeschrittene', 'Kinder', 'Erwachsene', 'Familien', 'Privatkurse', 'ab 6 Jahren', 'Video'],
  en: ['beginners', 'advanced', 'children', 'adults', 'families', 'private lessons', 'from about 6', 'video'],
  es: ['principiantes', 'avanzados', 'niños', 'adultos', 'familias', 'clases privadas', 'a partir de 6 años', 'vídeo'],
};

let out;
const read = (p) => readFile(join(out, p, 'index.html'), 'utf8');
const text = (html) => html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
const section = (html) => {
  const m = html.match(/<section[^>]*id="voor-wie"[\s\S]*?<\/section>/);
  assert.ok(m, 'no #voor-wie section');
  return text(m[0]);
};
const title = (html) => html.match(/<title>([^<]*)<\/title>/)[1].replace(/&amp;/g, '&');

before(async () => {
  out = await mkdtemp(join(tmpdir(), 'coco-whofor-'));
  execFileSync(process.execPath, [join(REPO, 'build.mjs')], { env: { ...process.env, COCO_OUT: out }, stdio: 'pipe' });
});

for (const lang of LANGS) {
  test(`${lang}: home and lessons carry the who-is-it-for block`, async () => {
    for (const page of [lang, `${lang}/${LESSONS[lang]}`]) {
      const s = section(await read(page)).toLowerCase();
      for (const term of TERMS[lang]) assert.ok(s.includes(term.toLowerCase()), `${page}: missing "${term}"`);
    }
  });

  test(`${lang}: FAQ age answer matches the owner (from 6, wetsuits from size 6)`, async () => {
    const t = text(await read(`${lang}/${FAQ[lang]}`));
    assert.match(t, /6/);
    assert.doesNotMatch(t, /5 (or|ou|of|oder|o) 6|5 (à|à) 6|5 à 6|5 bis 6/);
  });
}

test('de: titles carry Surfcamp, stay within 60 characters', async () => {
  for (const p of ['de', `de/${LESSONS.de}`, 'de/surfkurse-hossegor', 'de/surfkurse-seignosse']) {
    const t = title(await read(p));
    assert.match(t, /Surfcamp/, p);
    assert.ok(t.length <= 60, `${p}: ${t.length} chars: ${t}`);
  }
});

test('de: lessons in German are stated on the homepage and lessons page', async () => {
  for (const p of ['de', `de/${LESSONS.de}`]) assert.match(section(await read(p)), /auch auf Deutsch/, p);
  assert.match(await read('de'), /<meta name="description" content="[^"]*auf Deutsch/);
});

test('non-German languages do not claim German in their titles', async () => {
  for (const l of ['fr', 'nl', 'en', 'es']) assert.doesNotMatch(title(await read(l)), /German|Deutsch|Allemand|Duits|Alem/i);
});

test('llms.txt carries the age answer', async () => {
  const txt = await readFile(join(REPO, 'content/en.mjs'), 'utf8');
  assert.match(txt, /From what age can children join a lesson\?[^}]*from 6/i);
});
