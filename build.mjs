// Coco Surf School — design-06 (coral) multipage generator
import { execFileSync } from 'node:child_process';
import { cp, mkdir, writeFile } from 'node:fs/promises';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import fr from './content/fr.mjs';
import en from './content/en.mjs';
import nl from './content/nl.mjs';
import de from './content/de.mjs';
import es from './content/es.mjs';
import {
  LOGO, PALM, PHOTOS, ROLES, variant, widthsFor,
} from './scripts/image-manifest.mjs';

// Output directory. Defaults to the repo root; overridable so tests (and any
// out-of-tree build) can write somewhere disposable.
const REPO = dirname(fileURLToPath(import.meta.url));
const ROOT = process.env.COCO_OUT || REPO;
const SITE = 'https://www.coco-surfschool.com';
// Production build: PROD=1 node build.mjs
// Preview (default) keeps the site noindexed and fully disallowed.
const PROD = process.env.PROD === '1';

// `dist` is what Cloudflare Pages deploys (pages_build_output_dir). A deploy
// build that forgets PROD=1 would stamp "noindex, nofollow" on all 50 pages and
// write "Disallow: /" — silently deindexing the live site. Fail the build
// instead: a failed Pages build keeps the previous deployment serving.
const DEPLOY_DIR = 'dist';
if (!PROD && basename(resolve(ROOT)) === DEPLOY_DIR) {
  console.error(
    `Refusing to build: output dir "${DEPLOY_DIR}" is the Cloudflare deploy target, ` +
    `but PROD=1 is not set. That build would noindex every page and write ` +
    `"Disallow: /". Use: PROD=1 COCO_OUT=${DEPLOY_DIR} node build.mjs`,
  );
  process.exit(1);
}

// Not generated, but part of the deployable site. When building in place they
// are already beside the output; when building to a separate directory (the
// Cloudflare path) they must be copied in, or the site ships without CSS,
// JS, images, tide data, or its redirect rules.
const STATIC_ASSETS = ['styles.css', 'script.js', 'surf-report.js', '_redirects', '_headers', 'assets', 'data'];

async function copyStaticAssets() {
  if (resolve(ROOT) === resolve(REPO)) return; // building in place — nothing to copy
  for (const name of STATIC_ASSETS) {
    await cp(join(REPO, name), join(ROOT, name), { recursive: true });
  }
}
const ROBOTS_META = PROD ? '' : '<meta name="robots" content="noindex, nofollow">\n';
// The booking page renders a live sessions list from the Membrero CRM API.
// Until that API is reachable over https from this domain it would render a
// permanent "Loading available sessions…" state, so production omits it; the
// slugs are redirected to contact in _redirects. Setting COCO_BUILD_BOOK=1
// (with a real https COCO_API) is NOT enough on its own to bring the booking
// page back live: _redirects unconditionally 301s all five booking URLs to
// contact, and Cloudflare Pages applies that redirect regardless of whether
// a matching asset exists, so visitors (and crawlers) never reach the page
// this build emits. Fully re-enabling booking also requires deleting the
// five "Booking pages withheld…" rules further down in _redirects — otherwise
// the pages get built, get linked from the sitemap, and immediately 301 away
// again (a soft-404).
const BUILD_BOOK = process.env.COCO_BUILD_BOOK === '1';
const PROD_EXCLUDE = PROD && !BUILD_BOOK ? ['book'] : [];
// Draft surf-booking page — points at the CRM booking API. Configurable via
// COCO_API for other environments; defaults to the local dev tenant server.
const API_BASE = process.env.COCO_API || 'http://coco.membrero.test:8090';
// Never bake a non-https or dev/local API host into a production page.
if (PROD && BUILD_BOOK) {
  if (!/^https:\/\//.test(API_BASE)) {
    console.error(`Refusing to build: PROD=1 with the booking page enabled, but COCO_API is "${API_BASE}" (not https). Set COCO_API to the production booking API.`);
    process.exit(1);
  }
  const apiHost = new URL(API_BASE).hostname;
  if (/\.(test|local)$/.test(apiHost) || apiHost === 'localhost' || apiHost === '127.0.0.1') {
    console.error(`Refusing to build: PROD=1 with the booking page enabled, but COCO_API host "${apiHost}" is a dev/local host (.test, .local, localhost, or 127.0.0.1). Set COCO_API to the production booking API.`);
    process.exit(1);
  }
}
const LANGS = ['fr', 'nl', 'de', 'en', 'es'];
const XDEFAULT = 'fr';
const C = { fr, en, nl, de, es };
const OGLOCALE = { fr: 'fr_FR', en: 'en_GB', nl: 'nl_BE', de: 'de_DE', es: 'es_ES' };
const LANGNAME = { fr: 'Français', en: 'English', nl: 'Nederlands', de: 'Deutsch', es: 'Español' };
const FLAG = { fr: '🇫🇷', nl: '🇳🇱', de: '🇩🇪', en: '🇬🇧', es: '🇪🇸' };
// Owner social links — paste the real URLs here to switch the top-bar icons on:
const FB_URL = 'https://www.facebook.com/Coco-Surfschool-1393366264020009/';
const IG_URL = 'https://www.instagram.com/coco_surf_school_hossegor/';
const REVIEWS_WORD = { fr: 'avis Google', en: 'Google reviews', nl: 'Google reviews', de: 'Google-Bewertungen', es: 'reseñas Google' };
// The Google rating, in ONE place. It feeds both the visible rating badge and
// the aggregateRating in the business schema — those two used to be maintained
// separately and had drifted to "150+" on the page against reviewCount 7 in the
// markup, which is exactly the mismatch Google acts on.
const REVIEW_COUNT = 155;
const RATING_VALUE = '5.0';
const GOOGLE_REVIEWS_URL = 'https://www.google.com/maps/search/?api=1&amp;query=Coco%20Surf%20School%20Seignosse';
const SOC_SVG = {
  fb: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.9 3.78-3.9 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.9h-2.34V22c4.78-.79 8.44-4.94 8.44-9.94Z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2c2.72 0 3.06.01 4.12.06 1.07.05 1.8.22 2.43.47.66.25 1.22.6 1.77 1.15.55.55.9 1.11 1.15 1.77.25.63.42 1.36.47 2.43C21.99 8.94 22 9.28 22 12s-.01 3.06-.06 4.12c-.05 1.07-.22 1.8-.47 2.43-.25.66-.6 1.22-1.15 1.77-.55.55-1.11.9-1.77 1.15-.63.25-1.36.42-2.43.47-1.06.05-1.4.06-4.12.06s-3.06-.01-4.12-.06c-1.07-.05-1.8-.22-2.43-.47a4.9 4.9 0 0 1-1.77-1.15 4.9 4.9 0 0 1-1.15-1.77c-.25-.63-.42-1.36-.47-2.43C2.01 15.06 2 14.72 2 12s.01-3.06.06-4.12c.05-1.07.22-1.8.47-2.43.25-.66.6-1.22 1.15-1.77.55-.55 1.11-.9 1.77-1.15.63-.25 1.36-.42 2.43-.47C8.94 2.01 9.28 2 12 2Zm0 1.8c-2.67 0-2.99.01-4.04.06-.98.04-1.51.21-1.86.35-.47.18-.8.4-1.15.75-.35.35-.57.68-.75 1.15-.14.35-.31.88-.35 1.86-.05 1.05-.06 1.37-.06 4.04s.01 2.99.06 4.04c.04.98.21 1.51.35 1.86.18.47.4.8.75 1.15.35.35.68.57 1.15.75.35.14.88.31 1.86.35 1.05.05 1.37.06 4.04.06s2.99-.01 4.04-.06c.98-.04 1.51-.21 1.86-.35.47-.18.8-.4 1.15-.75.35-.35.57-.68.75-1.15.14-.35.31-.88.35-1.86.05-1.05.06-1.37.06-4.04s-.01-2.99-.06-4.04c-.04-.98-.21-1.51-.35-1.86a3.1 3.1 0 0 0-.75-1.15 3.1 3.1 0 0 0-1.15-.75c-.35-.14-.88-.31-1.86-.35-1.05-.05-1.37-.06-4.04-.06Zm0 3.06A5.14 5.14 0 1 1 6.86 12 5.14 5.14 0 0 1 12 6.86Zm0 1.8A3.34 3.34 0 1 0 15.34 12 3.34 3.34 0 0 0 12 8.66Zm5.34-3.14a1.2 1.2 0 1 1-1.2 1.2 1.2 1.2 0 0 1 1.2-1.2Z"/></svg>',
};

const PAGES = {
  home:      { fr: '',                        en: '',                       nl: '',                     de: '',                     es: '' },
  lessons:   { fr: 'cours-de-surf',           en: 'surf-lessons',           nl: 'surflessen',           de: 'surfkurse',            es: 'clases-de-surf' },
  coach:     { fr: 'monitrice-de-surf',       en: 'surf-coach',             nl: 'surfcoach',            de: 'surf-coach',           es: 'monitora-de-surf' },
  stay:      { fr: 'hebergement',             en: 'accommodation',          nl: 'accommodatie',         de: 'unterkunft',           es: 'alojamiento' },
  rental:    { fr: 'location',                en: 'rental',                 nl: 'verhuur',              de: 'verleih',              es: 'alquiler' },
  contact:   { fr: 'contact',                 en: 'contact',                nl: 'contact',              de: 'kontakt',              es: 'contacto' },
  hossegor:  { fr: 'cours-de-surf-hossegor',  en: 'surf-lessons-hossegor',  nl: 'surflessen-hossegor',  de: 'surfkurse-hossegor',   es: 'clases-de-surf-hossegor' },
  seignosse: { fr: 'cours-de-surf-seignosse', en: 'surf-lessons-seignosse', nl: 'surflessen-seignosse', de: 'surfkurse-seignosse',  es: 'clases-de-surf-seignosse' },
  team:      { fr: 'team-building-surf',      en: 'team-building',          nl: 'surf-teambuilding',    de: 'surf-teambuilding',    es: 'surf-team-building' },
  learn:     { fr: 'apprendre-a-surfer',      en: 'learn-to-surf',          nl: 'leren-surfen',         de: 'surfen-lernen',        es: 'aprender-a-surfear' },
  faq:       { fr: 'questions-frequentes',    en: 'faq',                    nl: 'veelgestelde-vragen',  de: 'haeufige-fragen',      es: 'preguntas-frecuentes' },
  legal:     { fr: 'mentions-legales',        en: 'legal-notice',           nl: 'wettelijke-vermeldingen', de: 'impressum',         es: 'aviso-legal' },
  privacy:   { fr: 'politique-de-confidentialite', en: 'privacy-policy',    nl: 'privacybeleid',        de: 'datenschutz',          es: 'politica-de-privacidad' },
  book:      { fr: 'reserver',                en: 'book',                   nl: 'reserveren',           de: 'buchen',               es: 'reservar' },
};
const KEYS = Object.keys(PAGES);
const EMITTED = KEYS.filter(k => !PROD_EXCLUDE.includes(k));
const NAV = ['lessons', 'coach', 'stay', 'rental', 'contact'];

const abs = (lang, key) => `${SITE}/${lang}/${PAGES[key][lang] ? PAGES[key][lang] + '/' : ''}`;

function urls(lang, key) {
  const depth = PAGES[key][lang] === '' ? 1 : 2;
  const root = '../'.repeat(depth);
  const u = {
    root, css: root + 'styles.css', js: root + 'script.js',
    img: (n) => root + 'assets/images/' + n,
    wa: 'https://wa.me/33647454265?text=' + encodeURIComponent(C[lang].waText),
  };
  for (const k of KEYS) u[k] = root + lang + '/' + (PAGES[k][lang] ? PAGES[k][lang] + '/' : '');
  // Excluded pages are not emitted; point their links at contact so no CTA
  // lands on a redirect or a 404.
  for (const k of PROD_EXCLUDE) u[k] = root + lang + '/' + PAGES.contact[lang] + '/';
  u.alt = {};
  for (const l of LANGS) u.alt[l] = root + l + '/' + (PAGES[key][l] ? PAGES[key][l] + '/' : '');
  return u;
}

// shared, real Google reviews (kept as-is across languages)
const REVIEWS = {
  fr: [
    ['R', 'Rozenn Laliat', 'Merci Annelies pour ton énergie et ta pédagogie ! Je suis ravie de t’avoir eu comme encadrante dans le cadre de ma première retraite de surf &amp; yoga'],
    ['L', 'L R', 'Superbe expérience de surf avec Annelies (surf coach) ! Que des bons souvenirs et les cours TOP. Des petits groupes et une super ambiance.'],
    ['N', 'nicolas berdery', 'Très bon professeur(e) ! Belle pédagogie et belle méthode ! Nous avons beaucoup progressé grâce à Annelise. Nous recommandons vivement !'],
    ['E', 'Emmanuelle M. Balaguer', 'Annelies est une prof super good vibes. J’ai adoré sa pédagogie et son énergie. Je garde un super souvenir de notre week end surf !'],
    ['F', 'Fabrice Buysschaert', 'Super expérience avec Coco Surf. Annelies, en plus d’être très sympa, est super pédagogue. Une première vraie vague surfée au bout de 4 jours !'],
    ['A', 'Audrey Montegut', 'C’était mon premier cours de surf. J’ai adoré la pédagogie d’Annelise et je reprendrai volontiers un ou plusieurs cours avec elle. Merci beaucoup !'],
    ['D', 'Dounia Morsy', 'Je garde un super souvenir de notre stage de surf en famille. Annelies nous a communiqué sa bonne humeur et surtout nous a fait progresser. Je recommande !'],
  ],
  en: [
    ['R', 'Rozenn Laliat', 'Thank you Annelies for your energy and your teaching! I was delighted to have you as my instructor for my very first surf &amp; yoga retreat.'],
    ['L', 'L R', 'Superb surf experience with Annelies (surf coach)! Nothing but great memories and top lessons. Small groups and a lovely atmosphere.'],
    ['N', 'nicolas berdery', 'A really good teacher! Great teaching and method — we progressed so much thanks to Annelies. We highly recommend!'],
    ['E', 'Emmanuelle M. Balaguer', 'Annelies is a super good-vibes teacher. I loved her teaching and her energy. I have a wonderful memory of our surf weekend!'],
    ['F', 'Fabrice Buysschaert', 'Great experience with Coco Surf. Annelies is really friendly and a fantastic teacher. I surfed my first real wave after 4 days!'],
    ['A', 'Audrey Montegut', 'It was my first surf lesson. I loved Annelies’ teaching and I’d gladly take one or more lessons with her again. Thank you so much!'],
    ['D', 'Dounia Morsy', 'I have a wonderful memory of our family surf camp. Annelies shared her good mood with us and, above all, helped us make real progress. Highly recommend!'],
  ],
  nl: [
    ['R', 'Rozenn Laliat', 'Bedankt Annelies voor je energie en je aanpak! Ik was zo blij dat jij mijn lesgever was tijdens mijn allereerste surf- &amp; yogaretreat.'],
    ['L', 'L R', 'Geweldige surfervaring met Annelies (surfcoach)! Alleen maar mooie herinneringen en toplessen. Kleine groepjes en een heerlijke sfeer.'],
    ['N', 'nicolas berdery', 'Een heel goede lesgever! Fijne aanpak en methode — we zijn enorm vooruitgegaan dankzij Annelies. Echt een aanrader!'],
    ['E', 'Emmanuelle M. Balaguer', 'Annelies is een lesgever met super good vibes. Ik was dol op haar aanpak en haar energie. Ik heb een heerlijke herinnering aan ons surfweekend!'],
    ['F', 'Fabrice Buysschaert', 'Toffe ervaring met Coco Surf. Annelies is niet alleen heel sympathiek, maar ook een fantastische lesgever. Na 4 dagen mijn eerste echte golf gesurft!'],
    ['A', 'Audrey Montegut', 'Het was mijn eerste surfles. Ik was dol op de aanpak van Annelies en ik neem graag nog een les met haar. Heel erg bedankt!'],
    ['D', 'Dounia Morsy', 'Ik heb een heerlijke herinnering aan onze surfstage met het gezin. Annelies deelde haar goede humeur en liet ons vooral echt vooruitgaan. Een aanrader!'],
  ],
};
const G_LOGO = '<symbol id="g-logo" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></symbol>';
const WA_SVG = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16.004 0h-.008C7.174 0 .002 7.174.002 16c0 3.5 1.128 6.744 3.046 9.38L1.05 31.3l6.128-1.96A15.9 15.9 0 0 0 16.004 32C24.826 32 32 24.826 32 16S24.826 0 16.004 0Zm9.318 22.6c-.386 1.09-1.918 1.994-3.14 2.258-.836.178-1.928.32-5.604-1.204-4.7-1.948-7.726-6.724-7.962-7.034-.226-.31-1.9-2.53-1.9-4.826 0-2.296 1.166-3.424 1.636-3.904.386-.394.914-.574 1.42-.574.164 0 .312.008.446.014.408.018.612.042.88.684.334.804 1.146 2.79 1.244 2.994.1.204.166.442.03.752-.128.31-.24.446-.442.684-.204.238-.398.42-.602.676-.186.222-.396.462-.16.868.236.398 1.05 1.73 2.256 2.802 1.556 1.386 2.844 1.816 3.29 2.002.334.138.732.106 1.006-.204.35-.398.78-1.058 1.216-1.71.31-.462.7-.52 1.108-.366.42.146 2.65 1.25 2.964 1.408.31.158.516.234.592.366.076.132.076.766-.31 1.856Z"/></svg>';
const SUN_UP = '<svg class="sr-sunic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="14" r="3"/><path d="M12 8V6.6M7.8 10 6.7 8.9M16.2 10l1.1-1.1M5.6 14H4M20 14h-1.6M3 18.5h18"/><path d="M9.7 5 12 2.7 14.3 5"/></svg>';
const SUN_DOWN = '<svg class="sr-sunic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="14" r="3"/><path d="M12 8V6.6M7.8 10 6.7 8.9M16.2 10l1.1-1.1M5.6 14H4M20 14h-1.6M3 18.5h18"/><path d="M9.7 3 12 5.3 14.3 3"/></svg>';
const WIND_ARROW = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3.2l4.4 8H13.2v9.6h-2.4V11.2H7.6z"/></svg>';

/**
 * FAQPage schema derived from the FAQ that actually renders, so the two can
 * never drift. Hand-maintaining a second copy in the content files is what
 * left two of five questions unmarked-up in every language.
 */
const faqSchema = (t) => t.faq && t.faq.length ? {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: t.faq.map(f => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
} : null;

/** Profiles that identify the same business entity. NOT html-escaped — this goes into JSON. */
const BUSINESS_SAMEAS = [FB_URL, IG_URL].filter(Boolean);

/** The two spot pages describe the same business, so they carry its schema too. */
const SPOT_KEYS = new Set(['hossegor', 'seignosse']);

/**
 * ONE identity for the school, shared by every page in every language.
 *
 * The full SportsActivityLocation used to be re-emitted on 15 URLs (home +
 * the two spot pages, x5 languages), each declaring its own page as `url` and
 * none carrying an @id — so nothing told a search engine these were one
 * business rather than fifteen competing ones. Now the entity is declared once
 * per language on the home page under a language-independent @id, and every
 * other page references that @id instead of restating it.
 */
const BUSINESS_ID = `${SITE}/#business`;

/** Text destined for JSON-LD: strip markup and decode the entities the content files carry. */
const plain = (s) => String(s)
  .replace(/<[^>]+>/g, ' ')
  .replace(/&amp;/g, '&').replace(/&nbsp;|&#160;/g, ' ')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
  .replace(/\s+/g, ' ')
  .trim();

/**
 * First euro amount in a rate line. The content files are not consistent about
 * which side the symbol goes: fr/de/es write "44 € pp", nl/en write "€44 p.p."
 * Matching only one form silently produced zero Offers for two languages, so
 * both are handled here.
 *   "44 € pp"                                  -> "44"
 *   "€44 p.p."                                 -> "44"
 *   "130 € <small>juil.–août : 180 €</small>"  -> "130"
 */
const firstEuro = (s) => {
  const m = plain(s).match(/€\s*(\d+(?:[.,]\d+)?)|(\d+(?:[.,]\d+)?)\s*€/);
  return m ? (m[1] ?? m[2]).replace(',', '.') : null;
};

/**
 * Location, kept here rather than in the five content files because it is
 * language-neutral and five copies is five chances to drift.
 *
 * This is a SERVICE-AREA business, not a shopfront. The school is itinerant —
 * its own Google profile says "Ecole Itinerante No Local Sur La Plage", and the
 * meeting point is agreed per lesson depending on where the conditions send
 * them that day (Les Bourdaines, elsewhere in Seignosse, Hossegor, Capbreton).
 *
 * So the address here is not a place you can walk into: it is the pin Google
 * already publishes on the Business Profile ("plage des Bourdaines, 40510
 * Seignosse"), restated verbatim. For a local business, the site and the
 * profile agreeing is what Google cross-checks; a near-miss is worse than
 * saying less. `areaServed` on the entity carries the real story — the school
 * operates across the whole stretch of coast, not from this point.
 *
 * Coordinates are the OpenStreetMap geocode of that address, not an estimate.
 *
 * Opening hours are published as a SEASON, not as clock times — see SEASON and
 * businessHours() below.
 */
const BUSINESS_PLACE = {
  streetAddress: 'Plage des Bourdaines',
  geo: { '@type': 'GeoCoordinates', latitude: 43.6979, longitude: -1.4392 },
};

/**
 * The school's teaching season, confirmed by Annelies on 2026-08-21: lessons run
 * from April to November, seven days a week.
 *
 * What she did NOT confirm is the daily opening and closing time, and there is a
 * good reason it is not a fixed pair of numbers: lesson times follow the tide and
 * the conditions, so they are agreed per booking. The Google profile shows a
 * 20:00 close and no opening time at all.
 *
 * So the markup states exactly what is known — every day, within this window —
 * and no `opens`/`closes`. Both are optional in schema.org. A search engine may
 * choose to ignore a specification without times; being ignored costs nothing,
 * whereas an invented 09:00 sends someone to a beach for nothing. That is the
 * same reasoning that kept hours off the site entirely until now, applied to the
 * half of the question she answered.
 */
const SEASON = { fromMonth: '04', fromDay: '01', toMonth: '11', toDay: '30' };
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

/**
 * The season window as absolute dates, for the year the build is run in — and
 * for NEXT year once this season has closed, so a December deploy does not ship
 * a validThrough that is already in the past.
 */
function seasonDates(now = new Date()) {
  const year = now.getUTCFullYear() + (now.getUTCMonth() + 1 > Number(SEASON.toMonth) ? 1 : 0);
  return {
    validFrom: `${year}-${SEASON.fromMonth}-${SEASON.fromDay}`,
    validThrough: `${year}-${SEASON.toMonth}-${SEASON.toDay}`,
  };
}

const businessHours = () => [{
  '@type': 'OpeningHoursSpecification',
  dayOfWeek: DAYS.map(d => `https://schema.org/${d}`),
  ...seasonDates(),
}];

/**
 * Who publishes the site, in one place.
 *
 * France requires this to be on the site at all (LCEN art. 6-III), so it is a
 * legal obligation rather than a nicety, and the same facts also appear in the
 * footer, the privacy policy and llms.txt. Five copies is five chances to drift,
 * which is why it lives here rather than in the five content files — the
 * content files translate the LABELS around these values, never the values.
 *
 * Source: Annelies's own URSSAF auto-entrepreneur record, 2026-08-21. The SIRET
 * it shows (81982561300030) matches the one the footer has always carried.
 */
const OWNER = {
  legalName: 'Annelies Maria Flore Debo',
  tradingName: 'Coco Surf School',
  street: '47 E avenue de la Marquèze',
  postcode: '40510',
  city: 'Seignosse',
  country: 'France',
  siret: '819 825 613 00030',
  siren: '819 825 613',
  ape: '8551Z',
  registered: '14/04/2016',
  phone: '+33 6 47 45 42 65',
  phoneHref: '+33647454265',
  email: 'cocobosurfschool@gmail.com',
  host: {
    name: 'Cloudflare, Inc.',
    address: '101 Townsend Street, San Francisco, CA 94107, United States',
    url: 'https://www.cloudflare.com',
  },
};
OWNER.fullAddress = `${OWNER.street}, ${OWNER.postcode} ${OWNER.city}, ${OWNER.country}`;

/** The business entity itself. Only the home page emits this. */
const businessSchema = (biz) => ({
  ...biz,
  '@id': BUSINESS_ID,
  address: { ...biz.address, streetAddress: BUSINESS_PLACE.streetAddress },
  geo: BUSINESS_PLACE.geo,
  sameAs: BUSINESS_SAMEAS,
  image: `${SITE}/assets/images/carousel-1.jpg`,
  currenciesAccepted: 'EUR',
  openingHoursSpecification: businessHours(),
  aggregateRating: { '@type': 'AggregateRating', ratingValue: RATING_VALUE, reviewCount: String(REVIEW_COUNT) },
});

/** A reference to the business, for pages that mention it but must not redeclare it. */
const businessRef = { '@id': BUSINESS_ID };

/** Annelies's occupation, per language. schema.org jobTitle wants a job, not a page kicker. */
const COACH_TITLE = {
  fr: 'Monitrice de surf',
  nl: 'Surfcoach',
  de: 'Surflehrerin',
  en: 'Surf coach',
  es: 'Monitora de surf',
};

/**
 * Offers derived from the rate cards that actually render, so the published
 * prices and the marked-up prices cannot drift — the same reason faqSchema
 * reads t.faq rather than a hand-kept copy. A card whose lines carry no euro
 * amount (e.g. "on request") simply contributes no Offer.
 */
function offersFrom(rates, lang, key) {
  if (!rates || !Array.isArray(rates.cards)) return [];
  const out = [];
  for (const card of rates.cards) {
    for (const [label, price] of card.lines || []) {
      const amount = firstEuro(price);
      if (!amount) continue;
      out.push({
        '@type': 'Offer',
        name: `${plain(card.h)} — ${plain(label)}`,
        price: amount,
        priceCurrency: 'EUR',
        availability: 'https://schema.org/InStock',
        url: abs(lang, key),
      });
    }
  }
  return out;
}

/** The lessons page: a Service the school provides, with its price list attached. */
function lessonsServiceSchema(t, lang, key) {
  const offers = offersFrom(t.rates, lang, key);
  if (!offers.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${abs(lang, key)}#service`,
    name: plain(t.h1 || t.crumb),
    description: plain(t.desc),
    serviceType: 'Surf lessons',
    provider: businessRef,
    areaServed: ['Seignosse', 'Hossegor', 'Capbreton', 'Les Landes'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: plain(t.rates.title || t.rates.eyebrow),
      itemListElement: offers,
    },
  };
}

/**
 * A spot page is not a second business — it is the same school teaching at a
 * named beach. Modelling it as a Service with areaServed keeps the location
 * signal without cloning the LocalBusiness onto another URL.
 */
const spotServiceSchema = (t, lang, key, area) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${abs(lang, key)}#service`,
  name: plain(t.h1html || t.h1 || t.crumb),
  description: plain(t.desc),
  serviceType: 'Surf lessons',
  provider: businessRef,
  areaServed: { '@type': 'Place', name: area },
});

/**
 * Annelies is the school's expertise, and the coach page already lists her
 * degree and certifications in prose. Person + hasCredential makes that
 * legible instead of leaving it as unmarked text.
 */
const coachSchema = (t, lang, key) => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE}/#annelies`,
  name: 'Annelies',
  // Not t.eyebrow — that is the page's kicker ("Votre coach"), which is a
  // greeting rather than an occupation.
  jobTitle: COACH_TITLE[lang],
  description: plain((t.body || [])[0] || t.desc),
  worksFor: businessRef,
  image: `${SITE}/assets/images/owner-coach-new.jpg`,
  knowsLanguage: ['nl', 'fr', 'en', 'de', 'es'],
  ...(Array.isArray(t.diplomas) && t.diplomas.length ? {
    hasCredential: t.diplomas.map(d => ({
      '@type': 'EducationalOccupationalCredential',
      name: plain(`${d[0]} ${d[1] || ''}`),
    })),
  } : {}),
});

/**
 * Breadcrumbs render on every interior page but were never marked up. Built
 * from the same two values crumbs() prints, so the markup cannot describe a
 * trail the visitor does not see.
 */
const breadcrumbSchema = (lang, key, c) => key === 'home' ? null : ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: plain(c.ui.crumbHome), item: abs(lang, 'home') },
    { '@type': 'ListItem', position: 2, name: plain(c.pages[key].crumb || c.pages[key].h1), item: abs(lang, key) },
  ],
});

/**
 * A plain-markdown brief at /llms.txt. Everything in it is read out of the
 * English content and the FR rate cards, so it restates the site rather than
 * asserting anything the site does not.
 */
function llmsTxt() {
  const c = C.en;
  const biz = C.fr.pages.home.jsonld;      // only priceRange is read, which is language-neutral
  const rates = C.en.pages.lessons.rates;  // the brief is in English; so are its labels

  const formulas = (rates.cards || []).map(card => {
    const lines = (card.lines || [])
      .map(([label, price]) => `  - ${plain(label)}: ${plain(price)}`)
      .join('\n');
    return `### ${plain(card.h)}\n${plain(card.sub)}\n${lines}`;
  }).join('\n\n');

  // Answer engines quote beginner questions more than anything else on a surf
  // school's site, and these answers are Annelies's own words rather than copy
  // written for a page. Read from the same list the FAQ page renders.
  const faqs = (c.pages.faq.faq || [])
    .map(f => `### ${plain(f.q)}\n${plain(f.a)}`)
    .join('\n\n');

  const pages = EMITTED
    .filter(k => k !== 'home')
    .map(k => `- [${plain(C.en.pages[k].crumb || C.en.pages[k].h1 || k)}](${abs('en', k)})`)
    .join('\n');

  return `# Coco Surf School

> ${plain(c.pages.home.desc)}

A surf school in Seignosse (Les Bourdaines) and Hossegor, in the Landes,
south-west France. Lessons are taught by Annelies, in Dutch, French, English,
German and Spanish. Rating ${RATING_VALUE} from ${REVIEW_COUNT}+ Google reviews.

## Facts

- Locations: Seignosse (Les Bourdaines), Hossegor, Capbreton — Landes, France
- Deluxe group lessons: maximum 6 people per instructor (minimum 2 to run)
- Group lessons: maximum 8 per instructor (minimum 3 to run)
- Lesson length: 1h30 in the water, about 2h in total
- Surfboard and wetsuit are included in every lesson and course
- Price range: ${plain(biz.priceRange)}
- Season: lessons run from April to November, seven days a week. Times follow
  the tide and the conditions, so they are agreed per booking rather than fixed
- A 30% deposit is due at booking; payment by bank transfer or cash
- Phone / WhatsApp: +33 6 47 45 42 65
- Email: cocobosurfschool@gmail.com
- SIRET: 819 825 613 00030

## Prices

All prices in EUR. "pp" means per person. These are the published ${new Date().getUTCFullYear()} rates;
the lessons page is authoritative.

${formulas}

## Common questions

${faqs}

## Languages

The site is published in French, Dutch, German, English and Spanish. French is
the default. Replace the /en/ segment with /fr/, /nl/, /de/ or /es/.

## Pages

${pages}

## Notes

- Lesson times depend on the tide, ocean conditions and your level, so they are
  agreed per booking rather than fixed.
- Annelies holds a Master in Physical Education (KU Leuven), an ISA Level 1 surf
  coaching qualification, the French carte professionnelle for surf instruction,
  and PSE1 first aid.
`;
}

/** Every JSON-LD object a page should carry, in emission order. */
function schemasFor(key, c, lang) {
  const t = c.pages[key], out = [];

  if (key === 'home' && t.jsonld) {
    out.push(businessSchema(t.jsonld));
  } else if (SPOT_KEYS.has(key)) {
    out.push(spotServiceSchema(t, lang, key, key === 'hossegor' ? 'Hossegor' : 'Seignosse — Les Bourdaines'));
  } else if (t.jsonld) {
    // Any other page that ships its own block keeps it verbatim.
    out.push(t.jsonld);
  }

  if (key === 'lessons') { const s = lessonsServiceSchema(t, lang, key); if (s) out.push(s); }
  if (key === 'coach') out.push(coachSchema(t, lang, key));
  // Any page that renders a FAQ gets the markup for it — the contact page's
  // booking questions, and the dedicated FAQ page's beginner questions.
  { const faq = faqSchema(t); if (faq) out.push(faq); }

  const bc = breadcrumbSchema(lang, key, c);
  if (bc) out.push(bc);

  return out;
}

function head(lang, key, c) {
  const t = c.pages[key], u = urls(lang, key);
  const alt = LANGS.map(l => `<link rel="alternate" hreflang="${l}" href="${abs(l, key)}">`).join('\n');
  const ld = schemasFor(key, c, lang)
    .map(s => `\n<script type="application/ld+json">\n${JSON.stringify(s, null, 2)}\n</script>`)
    .join('');
  const ogImg = `${SITE}/assets/images/${t.ogImage || 'a29fce_9ddbf1309cf04bb189e246d843dfc188.jpg'}`;
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>document.documentElement.className+=' js'</script>
${ROBOTS_META}<title>${t.title}</title>
<meta name="description" content="${t.desc}">
<link rel="canonical" href="${abs(lang, key)}">
${alt}
<link rel="alternate" hreflang="x-default" href="${abs(XDEFAULT, key)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="${OGLOCALE[lang]}">
<meta property="og:site_name" content="Coco Surf School">
<meta property="og:title" content="${t.ogTitle || t.title}">
<meta property="og:description" content="${t.ogDesc || t.desc}">
<meta property="og:url" content="${abs(lang, key)}">
<meta property="og:image" content="${ogImg}">
<meta property="og:image:alt" content="${t.ogImageAlt || 'Coco Surf School — Seignosse &amp; Hossegor'}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${t.ogTitle || t.title}">
<meta name="twitter:description" content="${t.ogDesc || t.desc}">
<meta name="twitter:image" content="${ogImg}">
<meta name="theme-color" content="#23413A">
<link rel="preload" href="${u.root}assets/fonts/petrona-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${u.css}?v=15">
<link rel="icon" href="${u.root}assets/images/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${u.root}assets/images/favicon-180.png">${ld}
</head>`;
}

function header(lang, key, c) {
  const u = urls(lang, key), ui = c.ui;
  const nav = NAV.map(k => `<li><a href="${u[k]}"${k === key ? ' aria-current="page"' : ''}>${ui.nav[k]}</a></li>`).join('\n        ');
  const lsw = LANGS.map(l => `<a href="${u.alt[l]}"${l === lang ? ' aria-current="true"' : ''} hreflang="${l}" title="${LANGNAME[l]}"><span aria-hidden="true">${FLAG[l]}</span> ${l.toUpperCase()}</a>`).join('\n        ');
  const socials = [
    FB_URL ? `<a class="soc" href="${FB_URL}" target="_blank" rel="noopener" aria-label="Facebook">${SOC_SVG.fb}</a>` : '',
    IG_URL ? `<a class="soc" href="${IG_URL}" target="_blank" rel="noopener" aria-label="Instagram">${SOC_SVG.ig}</a>` : '',
  ].join('');
  return `<body id="top">
<div class="topbar"><div class="wrap topbar-inner">
    <p class="topbar-speak">We speak <span aria-hidden="true">🇫🇷 🇳🇱 🇩🇪 🇬🇧 🇪🇸</span></p>
    ${socials ? `<div class="topbar-social">${socials}</div>` : ''}
  </div></div>
<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="${u.home}" aria-label="Coco Surf School">
      ${graphic(u, LOGO, { sizes: '46px', w: 46, h: 46, alt: 'Logo Coco Surf School', lazy: false })}
      <span class="brand-text"><b>Coco Surf School</b><span>Seignosse · Hossegor</span></span>
    </a>
    <nav class="nav" id="mainnav" aria-label="${ui.navLabel}">
      <ul class="nav-links">
        ${nav}
      </ul>
      <a class="btn btn--primary btn--sm" href="${u.contact}">${ui.book}</a>
      <div class="lang-switch" role="group" aria-label="${ui.langLabel}">
        ${lsw}
      </div>
    </nav>
    <button class="nav-toggle" aria-label="${ui.menuOpen}" aria-expanded="false" aria-controls="mainnav"><span></span></button>
  </div>
</header>
<div class="nav-scrim"></div>`;
}

function crumbs(lang, key, c) {
  if (key === 'home') return '';
  const u = urls(lang, key), t = c.pages[key];
  return `<nav class="crumbs" aria-label="Breadcrumb"><div class="wrap"><a href="${u.home}">${c.ui.crumbHome}</a><span class="sep">/</span><span aria-current="page">${t.crumb || t.h1}</span></div></nav>`;
}

function footer(lang, key, c) {
  const u = urls(lang, key), ui = c.ui;
  const navcol = NAV.map(k => `<li><a href="${u[k]}">${ui.nav[k]}</a></li>`).join('\n          ');
  const flangs = LANGS.map(l => `<a href="${u.alt[l]}" hreflang="${l}">${l.toUpperCase()}</a>`).join('\n        ');
  return `<footer class="site-footer">
  <div class="wrap">
    <div class="footer-grid">
      <div class="footer-brand">
        ${graphic(u, LOGO, { sizes: '66px', w: 66, h: 66, alt: 'Logo Coco Surf School' })}
        <p>${ui.footTagline}</p>
      </div>
      <div class="footer-col">
        <h2>${ui.footNav}</h2>
        <ul>
          ${navcol}
          <li><a href="${u.learn}">${ui.nav.learn || 'Learn to surf'}</a></li>
          <!-- Corporate team building is a high-value booking and was the least
               linked page on the site: in neither nav, so 5 inbound links against
               6+ everywhere else. The footer is the cheapest place to fix that. -->
          <li><a href="${u.team}">${ui.nav.team || c.pages.team.crumb}</a></li>
          <li><a href="${u.faq}">${ui.nav.faq || c.pages.faq.crumb}</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h2>Contact</h2>
        <ul>
          <li><a href="tel:+33647454265">06 47 45 42 65</a></li>
          <li><a href="mailto:cocobosurfschool@gmail.com">cocobosurfschool@gmail.com</a></li>
          <li>Seignosse · Hossegor, Landes</li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© ${new Date().getUTCFullYear()} Coco Surf School · SIRET ${OWNER.siret}</span>
      <!-- France requires the mentions légales to be reachable from every page
           (LCEN art. 6-III), so they live in the footer rather than in a nav
           that only some pages carry. -->
      <span class="footer-legal"><a href="${u.legal}">${ui.nav.legal || c.pages.legal.crumb}</a><a href="${u.privacy}">${ui.nav.privacy || c.pages.privacy.crumb}</a></span>
      <span class="lang-inline">${ui.langWord} :
        ${flangs}
      </span>
    </div>
    <p class="site-credit">Webdesign by <a href="https://trouvee.be" target="_blank" rel="noopener">Trouvee</a></p>
  </div>
</footer>
<a class="wa-fab" href="${u.wa}" target="_blank" rel="noopener" aria-label="WhatsApp">${WA_SVG}</a>
<script src="${u.js}?v=7" defer></script>
</body>
</html>`;
}

/* ---------- responsive images ---------- */

/** attr="value", or nothing at all when the value is empty. */
const attr = (name, value) => (value ? ` ${name}="${value}"` : '');

/**
 * A photograph, as <picture> with AVIF and WebP ladders.
 *
 * The <img> fallback deliberately points at the untouched master: the browsers
 * that would use it are the last couple of percent, and pointing them at the
 * master costs no extra file in the repo. Every modern browser takes an AVIF
 * one sixth the size.
 *
 * `role` selects the `sizes` string — see ROLES in scripts/image-manifest.mjs.
 * Getting `sizes` wrong is the usual way responsive images end up slower than
 * what they replaced, so the roles are measured against the real layout rather
 * than estimated.
 *
 * `priority` marks the one image expected to be the LCP: eager, high priority.
 * Everything else stays lazy.
 */
function picture(u, name, { role, alt = '', cls = '', style = '', priority = false, hidden = false } = {}) {
  const widths = widthsFor(name);
  const sizes = ROLES[role];
  if (!sizes) throw new Error(`picture(${name}): unknown role "${role}"`);
  const src = PHOTOS[name];
  if (!src) throw new Error(`picture(${name}): not in the image manifest`);
  const ladder = ext => widths.map(w => `${u.img(variant(name, w))}.${ext} ${w}w`).join(', ');
  // width/height describe the master, because the master is what src points at.
  // Every variant shares its ratio, so the reserved box is right either way.
  return '<picture>'
    + `<source type="image/avif" srcset="${ladder('avif')}" sizes="${sizes}">`
    + `<source type="image/webp" srcset="${ladder('webp')}" sizes="${sizes}">`
    + `<img src="${u.img(name)}"${attr('class', cls)} alt="${alt}"`
    + ` width="${src[0]}" height="${src[1]}"`
    + (priority ? ' fetchpriority="high"' : ' loading="lazy"')
    + ' decoding="async"'
    + (hidden ? ' aria-hidden="true"' : '')
    + attr('style', style)
    + '></picture>';
}

/**
 * A flat graphic (the logo, the palm silhouette). Same idea, except the
 * fallback is a resized PNG rather than the master — both masters are
 * 1600x1600 and neither renders above 250px, so the master would be the single
 * heaviest download on the page.
 */
function graphic(u, spec, { sizes, w, h, alt = '', cls = '', style = '', hidden = false, lazy = true } = {}) {
  const max = Math.max(...spec.widths);
  const ladder = ext => spec.widths.map(x => `${u.img(variant(spec.src, x))}.${ext} ${x}w`).join(', ');
  return '<picture>'
    + `<source type="image/avif" srcset="${ladder('avif')}" sizes="${sizes}">`
    + `<source type="image/webp" srcset="${ladder('webp')}" sizes="${sizes}">`
    + `<img src="${u.img(variant(spec.src, max))}.png"${attr('class', cls)} alt="${alt}"`
    + ` width="${w}" height="${h}"`
    + (lazy ? ' loading="lazy"' : '')
    + ' decoding="async"'
    + (hidden ? ' aria-hidden="true"' : '')
    + attr('style', style)
    + '></picture>';
}

/* ---------- shared section fragments ---------- */
function trustBar(t) {
  return `<section class="trust"><div class="wrap trust-grid">
    ${t.trust.map(i => `<div class="trust-item"><span class="ic">${i.ic}</span><div><b>${i.b}</b><span>${i.s}</span></div></div>`).join('\n    ')}
  </div></section>`;
}
/**
 * `level` is the heading level of each card title. On the home page the grid
 * sits inside an h2 section so the cards are h3; on the lessons page the cards
 * ARE the top-level sections under the h1, so they must be h2 or the page
 * skips a level.
 */
/** "Who is it for" block, shared by the homepage and the lessons page. */
const whoForSection = (w) => w ? `<section class="section" id="voor-wie">
  <div class="wrap">
    <div class="section-head center reveal"><p class="eyebrow">${w.eyebrow}</p><h2 class="section-title" style="margin-inline:auto">${w.title}</h2><p class="lead" style="margin-inline:auto">${w.lead}</p></div>
    <div class="philo-grid">${w.points.map(pt => `<div class="extra-card reveal"><h3>${pt.h}</h3><p>${pt.p}</p></div>`).join('')}</div>${w.note ? `
    <p class="lessons-note reveal" style="margin-top:1.3rem"><span>🗣️</span><span>${w.note}</span></p>` : ''}
  </div>
</section>` : '';

function lessonCards(u, cards, level = 3) {
  return cards.map((c, i) => `<article class="lesson-card reveal">
      <div class="lesson-pic">${picture(u, c.img, { role: 'card', alt: c.alt })}</div>
      <div class="card-head"><h${level}>${c.title}</h${level}>${c.from ? `<span class="from">${c.from}</span>` : `<span class="num">0${i + 1}</span>`}</div>
      <p>${c.p}</p>
      <div class="chips">${c.chips.map(ch => `<span class="chip">${ch}</span>`).join('')}</div>
    </article>`).join('\n    ');
}
function reviewsSection(t, lang) {
  return `<section class="section" id="reviews">
  <svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">${G_LOGO}</svg>
  <div class="wrap">
    <div class="reviews-head reveal">
      <div><p class="eyebrow">${t.reviews.eyebrow}</p><h2 class="section-title">${t.reviews.title}</h2></div>
      <div class="reviews-summary">
        <svg class="g-mark" viewBox="0 0 48 48" role="img" aria-label="Google"><use href="#g-logo"/></svg>
        <div><div class="rs-score"><b>5,0</b><span class="stars" aria-hidden="true">★★★★★</span></div><p class="rs-sub">${t.reviews.sub}</p></div>
        <a class="btn btn--ghost btn--sm reviews-cta" href="https://www.google.com/maps/search/?api=1&amp;query=Coco%20Surf%20School%20Seignosse" target="_blank" rel="noopener">${t.reviews.cta}</a>
      </div>
    </div>
    <div class="reviews-carousel reveal" role="region" aria-roledescription="carousel" aria-label="${t.reviews.title}">
      <div class="reviews-track">
        ${(REVIEWS[lang] || REVIEWS.fr).map(([in_, name, text]) => `<article class="review-card"><header class="rc-head"><span class="rc-avatar" aria-hidden="true">${in_}</span><div class="rc-id"><b>${name}</b><span class="rc-stars" aria-label="5/5">★★★★★</span></div><svg class="rc-g" viewBox="0 0 48 48" role="img" aria-label="Google"><use href="#g-logo"/></svg></header><p class="rc-text">${text}</p></article>`).join('\n        ')}
      </div>
      <div class="reviews-controls">
        <button type="button" class="review-btn" data-dir="prev" aria-label="prev">‹</button>
        <div class="review-dots" role="tablist"></div>
        <button type="button" class="review-btn" data-dir="next" aria-label="next">›</button>
      </div>
    </div>
  </div>
</section>`;
}

/* ---------- page renderers ---------- */
const R = {
  home(u, t, ui, lang) {
    const h = t.hero;
    return `
<section class="hero" id="accueil">
  ${graphic(u, PALM, { sizes: '230px', w: 240, h: 240, cls: 'palm-mark', hidden: true, style: 'top:-40px;right:0;width:230px' })}
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="eyebrow">${h.eyebrow}</p>
      <a class="rating-badge" href="${GOOGLE_REVIEWS_URL}" target="_blank" rel="noopener"><span class="rb-stars" aria-hidden="true">★★★★★</span><b>${RATING_VALUE.replace('.', ',')}</b><span class="rb-count">${REVIEW_COUNT}+ ${REVIEWS_WORD[lang]}</span></a>
      <h1>${h.h1}</h1>
      <p class="lead">${h.lead}</p>
      <div class="hero-cta"><a class="btn btn--primary" href="${u.book}">${h.cta1}</a><a class="btn btn--ghost" href="${u.lessons}">${h.cta2}</a>${h.cta3 ? `<a class="btn btn--coral" href="${u.lessons}#tarifs">${h.cta3}</a>` : ''}</div>
      <div class="hero-facts">${h.facts.map(f => `<div class="hero-fact"><b>${f.b}</b><span>${f.s}</span></div>`).join('')}</div>
      <p class="we-speak">We speak <span aria-hidden="true">🇫🇷 🇳🇱 🇩🇪 🇬🇧 🇪🇸</span></p>
    </div>
    <div class="hero-media">
      <div class="hero-slides">
        ${picture(u, 'carousel-1.jpg', { role: 'hero', alt: h.imgAlt, priority: true })}
        ${picture(u, 'carousel-coach.jpg', { role: 'hero' })}
        ${picture(u, 'real-group.jpg', { role: 'hero', cls: 'hs-group', style: 'object-position:30% center' })}
        ${picture(u, 'real-carousel-kids.jpg', { role: 'hero' })}
      </div>
      <div class="hero-badge"><span class="dot">🌊</span><span><b>${h.badge1}</b><span>${h.badge2}</span></span></div>
    </div>
  </div>
</section>
${trustBar(t)}
${whoForSection(t.whoFor)}
<section class="section" id="filosofie">
  <div class="wrap">
    <div class="section-head center reveal"><p class="eyebrow">${t.philosophy.eyebrow}</p><h2 class="section-title" style="margin-inline:auto">${t.philosophy.title}</h2><p class="lead" style="margin-inline:auto">${t.philosophy.lead}</p></div>
    <div class="philo-grid">${t.philosophy.points.map(pt => `<div class="extra-card reveal"><h3>${pt.h}</h3><p>${pt.p}</p></div>`).join('')}</div>
  </div>
</section>
<section class="section" id="cours">
  <div class="wrap">
    <div class="section-head reveal"><p class="eyebrow">${t.lessonsT.eyebrow}</p><h2 class="section-title">${t.lessonsT.title}</h2><p class="lead">${t.lessonsT.lead}</p></div>
    <div class="lessons-grid">
      ${lessonCards(u, t.lessonsT.cards)}
    </div>
    <p style="text-align:center;margin:1.1rem 0 0"><a class="btn btn--ghost" href="${u.lessons}">${t.lessonsT.more}</a></p>
  </div>
</section>
${reviewsSection(t, lang)}
<section class="section section--tint">
  <div class="wrap teaser-split">
    <div class="ts-media reveal">${picture(u, 'a29fce_449771ae1e2d4c52aa0fbe3159160d3b.jpg', { role: 'teaser', alt: t.coachT.alt })}</div>
    <div class="ts-body reveal"><h2>${t.coachT.title}</h2><p class="coach-quote">${t.coachT.quote}</p><p>${t.coachT.p}</p><p><a class="btn btn--ghost" href="${u.coach}">${t.coachT.cta}</a></p></div>
  </div>
</section>
<section class="section section--tint" id="surf-report" data-lang="${lang}" data-tide="${u.root}data/tide/" data-high="${t.surfReport.high}" data-low="${t.surfReport.low}">
  <div class="wrap">
    <p class="eyebrow sr-eyebrow reveal">${t.surfReport.eyebrow}</p>
    <div class="sr-tabs reveal">
      <button type="button" class="sr-tab is-active" data-day="0">${t.surfReport.today} <span id="sr-date"></span></button>
      <button type="button" class="sr-tab" data-day="1">${t.surfReport.tomorrow}</button>
    </div>
    <div class="sr-rows reveal">
      <div class="sr-row">
        <div class="sr-card sr-c-air">
          <div class="sr-air-top"><span class="sr-ic" id="sr-icon"></span><b class="sr-big" id="sr-air">–</b></div>
          <div class="sr-air-foot"><span id="sr-cond">–</span><span class="sr-lbl">${t.surfReport.air}</span></div>
        </div>
        <div class="sr-card sr-c-wave"><b class="sr-big" id="sr-wave">–</b><span class="sr-lbl sr-lbl-c">${t.surfReport.wave}</span></div>
        <div class="sr-card sr-c-tide">
          <div class="sr-tide-head"><span class="sr-lbl">${t.surfReport.tide}</span><span class="sr-coef" id="sr-coef"></span></div>
          <div class="sr-curve" id="sr-curve" aria-hidden="true"></div>
          <div class="sr-tide-times" id="sr-tide"></div>
        </div>
      </div>
      <div class="sr-row">
        <div class="sr-card sr-c-sun">
          <div class="sr-sun-col">${SUN_UP}<b id="sr-sunrise">–</b><span class="sr-lbl">${t.surfReport.sunrise}</span></div>
          <span class="sr-sun-sep"></span>
          <div class="sr-sun-col">${SUN_DOWN}<b id="sr-sunset">–</b><span class="sr-lbl">${t.surfReport.sunset}</span></div>
        </div>
        <div class="sr-card sr-c-wind">
          <div class="sr-wind-row"><b class="sr-big"><span id="sr-wind">–</span> <small>km/h</small></b><span class="sr-dial"><span class="sr-arrow" id="sr-arrow">${WIND_ARROW}</span></span></div>
          <span class="sr-lbl sr-lbl-c">${t.surfReport.wind}</span>
        </div>
        <div class="sr-card sr-c-uv">
          <span class="sr-lbl sr-uv-lbl">${t.surfReport.uv}</span>
          <b class="sr-uvnum" id="sr-uv">–</b>
          <span class="sr-uvbadge" id="sr-uvbadge"></span>
        </div>
      </div>
    </div>
    <p class="sr-unavailable">${t.surfReport.unavailable}</p>
  </div>
</section>
<script src="${u.root}surf-report.js?v=2" defer></script>
<section class="section">
  <div class="wrap">
    <div class="section-head reveal"><p class="eyebrow">${t.spots.eyebrow}</p><h2 class="section-title">${t.spots.title}</h2><p class="lead">${t.spots.lead}</p></div>
    <div class="spots-grid">
      <a class="spot-card reveal" href="${u.seignosse}">${picture(u, 'a29fce_571dd78100a24c038429f1bfaf22b936.jpg', { role: 'spot', alt: t.spots.seignosse.alt })}<div class="sc-body"><h3>${t.spots.seignosse.h}</h3><p>${t.spots.seignosse.p}</p></div></a>
      <a class="spot-card reveal" href="${u.hossegor}">${picture(u, 'owner-spots.jpg', { role: 'spot', alt: t.spots.hossegor.alt })}<div class="sc-body"><h3>${t.spots.hossegor.h}</h3><p>${t.spots.hossegor.p}</p></div></a>
    </div>
  </div>
</section>
<section class="cta-band"><div class="wrap"><div><h2>${t.cta.h}</h2><p>${t.cta.p}</p></div><div class="hero-cta"><a class="btn btn--coral" href="${u.contact}">${t.cta.b1}</a><a class="btn btn--primary" href="${u.lessons}#tarifs">${t.hero.cta3}</a><a class="btn btn--ghost" href="${u.wa}" target="_blank" rel="noopener">${t.cta.b2}</a></div></div></section>`;
  },

  lessons(u, t, ui) {
    return `
<section class="page-hero"><div class="wrap"><div class="ph-copy reveal"><p class="eyebrow">${t.eyebrow}</p><h1>${t.h1html}</h1><p class="lead">${t.lead}</p><div class="hero-cta"><a class="btn btn--primary" href="${u.contact}">${t.cta1}</a><a class="btn btn--ghost" href="${u.wa}" target="_blank" rel="noopener">${t.cta2}</a></div><p class="we-speak">We speak <span aria-hidden="true">🇫🇷 🇳🇱 🇩🇪 🇬🇧 🇪🇸</span></p></div></div></section>
${whoForSection(t.whoFor)}
<section class="section"><div class="wrap"><div class="lessons-grid">
  ${lessonCards(u, t.cards, 2)}
</div><p class="lessons-note reveal"><span>💡</span><span>${t.note}</span></p></div></section>
<section class="section section--tint" id="tarifs"><div class="wrap">
  <div class="section-head center reveal"><p class="eyebrow">${t.rates.eyebrow}</p><h2 class="section-title" style="margin-inline:auto">${t.rates.title}</h2><p class="lead" style="margin-inline:auto">${t.rates.lead}</p></div>
  <div class="rates-grid">
    ${t.rates.cards.map(rc => `<article class="rate-card${rc.featured ? ' featured' : ''} reveal"><div class="rate-head"><h3>${rc.h}</h3>${rc.flag ? `<span class="flag">${rc.flag}</span>` : ''}</div><p class="sub">${rc.sub}</p><ul class="price-list">${rc.lines.map(l => `<li><span>${l[0]}</span><span class="p">${l[1]}</span></li>`).join('')}</ul><p class="incl">${rc.incl}</p></article>`).join('\n    ')}
  </div>
  <div class="rates-extra">${t.rates.extra.map(e => `<div class="extra-card reveal"><h4>${e.h}</h4><p>${e.p}</p></div>`).join('')}</div>
</div></section>`;
  },

  coach(u, t, ui) {
    return `
<section class="section section--tint" id="coach" style="padding-top:clamp(2.4rem,5vw,3.4rem)"><div class="wrap coach-grid">
  <div class="coach-photo reveal">${picture(u, 'owner-coach-new.jpg', { role: 'coach', alt: t.imgAlt, priority: true })}</div>
  <div class="coach-body reveal">
    <p class="eyebrow">${t.eyebrow}</p>
    <h1 class="section-title">${t.h1}</h1>
    <p class="coach-quote">${t.quote}</p>
    ${t.body.map(p => `<p>${p}</p>`).join('\n    ')}
    <p class="coach-sign">— Annelies</p>
    <div class="diplomas"><h2>${t.dipTitle}</h2><ul class="diploma-list">${t.diplomas.map(d => `<li><b>${d[0]}</b> ${d[1]}</li>`).join('')}</ul></div>
    <p style="margin-top:1.6rem"><a class="btn btn--primary" href="${u.contact}">${t.cta}</a></p>
  </div>
</div></section>`;
  },

  stay(u, t, ui) {
    return `
<section class="page-hero"><div class="wrap"><div class="ph-copy reveal"><p class="eyebrow">${t.eyebrow}</p><h1>${t.h1html}</h1><p class="lead">${t.lead}</p></div></div></section>
<section class="section"><div class="wrap"><div class="stay-grid">
  ${t.cards.map(s => `<article class="stay-card reveal"><span class="pin">${s.pin}</span><h2>${s.h}</h2><p>${s.p}</p><a class="link" href="${s.href}"${s.href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${s.link}</a></article>`).join('\n  ')}
</div></div></section>`;
  },

  rental(u, t, ui) {
    // The wrapper scrolls horizontally on narrow screens (min-width: 480px on
    // the table). A scrollable box that cannot be focused is unreachable by
    // keyboard, so it takes tabindex plus a name to announce — WCAG 2.1.1.
    const table = (cols, rows, label) => `<div class="rental-table-wrap" tabindex="0" role="region" aria-label="${label}"><table class="rental-table"><thead><tr>${cols.map((h, i) => `<th${i === 0 ? '' : ' class="num"'}>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr><th>${r[0]}</th>${r.slice(1).map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    return `
<section class="page-hero"><div class="wrap"><div class="ph-copy reveal"><p class="eyebrow">${t.eyebrow}</p><h1>${t.h1html}</h1><p class="lead">${t.lead}</p></div></div></section>
<section class="section"><div class="wrap">
  <div class="reveal">${table(t.cols1, [[t.board, ...t.rows1.board], [t.wetsuit, ...t.rows1.wetsuit]], t.cols1[0])}</div>
  <div class="reveal" style="margin-top:1.3rem">${table(t.cols2, [[t.board, ...t.rows2.board], [t.wetsuit, ...t.rows2.wetsuit]], t.cols2[0])}</div>
  <p class="lessons-note reveal" style="margin-top:1.5rem"><span>💡</span><span>${t.note}</span></p>
  <p class="reveal" style="margin-top:1.6rem;text-align:center"><a class="btn btn--primary" href="${u.contact}">${t.cta}</a></p>
</div></section>`;
  },
  contact(u, t, ui, lang, key, c) {
    return `
<section class="section section--tint" id="contact" style="padding-top:clamp(2.4rem,5vw,3.4rem)"><div class="wrap contact-grid">
  <div class="contact-info reveal">
    <p class="eyebrow">${t.eyebrow}</p><h1 class="section-title">${t.h1}</h1><p class="lead">${t.lead}</p>
    <ul class="contact-lines">
      <li><span class="ic">📞</span><div><b>${t.phone}</b><a href="tel:+33647454265">06 47 45 42 65</a></div></li>
      <li><span class="ic">💬</span><div><b>WhatsApp</b><a href="${u.wa}" target="_blank" rel="noopener">06 47 45 42 65</a></div></li>
      <li><span class="ic">✉️</span><div><b>Email</b><a href="mailto:cocobosurfschool@gmail.com">cocobosurfschool@gmail.com</a></div></li>
      <li><span class="ic">📍</span><div><b>${t.where}</b><span>Seignosse — Les Bourdaines &amp; Hossegor, Landes</span></div></li>
    </ul>
    <p class="deposit-note">${t.deposit}</p>
  </div>
  <form class="contact-form reveal" action="/api/contact" method="post" data-sending="${t.fSending}" data-ok="${t.fOk}" data-err="${t.fErr}" novalidate>
    <div class="field"><label for="c-name">${t.fName}</label><input id="c-name" name="name" type="text" autocomplete="name" required></div>
    <div class="field"><label for="c-email">${t.fEmail}</label><input id="c-email" name="email" type="email" autocomplete="email" required></div>
    <div class="field"><label for="c-msg">${t.fMsg}</label><textarea id="c-msg" name="message" placeholder="${t.fPlaceholder}" required></textarea></div>
    <div class="hp" aria-hidden="true" style="position:absolute;left:-9999px;top:auto;width:1px;height:1px;overflow:hidden"><label for="c-company">Company</label><input id="c-company" name="company" type="text" tabindex="-1" autocomplete="off"></div>
    <!-- Annelies does reuse these addresses for occasional news, so the opt-in
         is asked for here rather than assumed. Unticked by default, and the box
         is not required to send the form: GDPR consent has to be a free choice,
         and bundling it into "send" would not be one. -->
    <p class="form-privacy">${t.fPrivacy} <a href="${u.privacy}">${c.pages.privacy.crumb}</a>.</p>
    <label class="surf-consent"><input type="checkbox" name="consent" value="1"> <span>${t.fConsent}</span></label>
    <button type="submit" class="btn btn--coral">${t.send}</button>
    <p class="form-status" role="status" aria-live="polite" hidden></p>
  </form>
</div></section>
<section class="section" id="faq"><div class="wrap">
  <div class="section-head center reveal"><p class="eyebrow">FAQ</p><h2 class="section-title" style="margin-inline:auto">${t.faqTitle}</h2></div>
  <div class="faq-list">${t.faq.map(f => `<details class="faq-item reveal"><summary>${f.q}<span class="chev">+</span></summary><div class="faq-body"><p>${f.a}</p></div></details>`).join('')}</div>
  <p class="faq-more reveal"><a class="link" href="${u.faq}">${t.faqMore} <span aria-hidden="true">→</span></a></p>
</div></section>`;
  },

  // `article` also serves the team and learn pages; only the two spot pages
  // get the cross-link, so nothing connected Hossegor and Seignosse before.
  article(u, t, ui, lang, key, c) {
    const other = key === 'hossegor' ? 'seignosse' : key === 'seignosse' ? 'hossegor' : null;
    const crossLink = other
      ? `<a class="spot-crosslink" href="${u[other]}">${c.pages[other].crumb} <span aria-hidden="true">→</span></a>`
      : '';
    return `
<section class="page-hero has-media"><div class="wrap">
  <div class="ph-copy reveal"><p class="eyebrow">${t.eyebrow}</p><h1>${t.h1html}</h1><p class="lead">${t.lead}</p><div class="hero-cta"><a class="btn btn--primary" href="${u.contact}">${t.cta1}</a><a class="btn btn--ghost" href="${u.lessons}">${t.cta2}</a></div></div>
  <div class="ph-media reveal">${picture(u, t.img, { role: 'pagehero', alt: t.imgAlt, priority: true })}</div>
</div></section>
<section class="section"><div class="wrap article-grid">
  <div class="prose reveal">${t.body}</div>
  <aside class="aside-card reveal"><h3>${t.aside.h}</h3><p>${t.aside.p}</p><div class="mini"><a href="tel:+33647454265">06 47 45 42 65</a><a href="mailto:cocobosurfschool@gmail.com">cocobosurfschool@gmail.com</a></div><a class="btn btn--primary" href="${u.contact}">${t.aside.b1}</a><a class="btn btn--ghost" href="${u.wa}" target="_blank" rel="noopener">${t.aside.b2}</a>${crossLink}</aside>
</div></section>`;
  },

  /**
   * The beginner FAQ. Questions carry a `g` (group) label and are rendered in
   * runs under an h2, so the page reads as three themed sections rather than a
   * wall of eleven toggles — without splitting the list into a nested shape the
   * FAQPage schema would then have to flatten back out.
   */
  faq(u, t, ui, lang, key, c) {
    const groups = [];
    for (const f of t.faq) {
      if (!groups.length || groups[groups.length - 1].g !== f.g) groups.push({ g: f.g, items: [] });
      groups[groups.length - 1].items.push(f);
    }
    const item = f => `<details class="faq-item reveal"><summary>${f.q}<span class="chev">+</span></summary><div class="faq-body"><p>${f.a}</p></div></details>`;
    return `
<section class="page-hero"><div class="wrap"><div class="ph-copy reveal"><p class="eyebrow">${t.eyebrow}</p><h1>${t.h1html}</h1><p class="lead">${t.lead}</p><div class="hero-cta"><a class="btn btn--primary" href="${u.contact}">${t.cta1}</a><a class="btn btn--ghost" href="${u.lessons}">${t.cta2}</a></div></div></div></section>
<section class="section" id="faq"><div class="wrap">
  ${groups.map(g => `<div class="faq-group reveal"><h2 class="section-title">${g.g}</h2><div class="faq-list">${g.items.map(item).join('')}</div></div>`).join('\n  ')}
  <div class="faq-outro reveal"><p>${t.outro}</p><a class="btn btn--coral" href="${u.contact}">${t.cta1}</a></div>
</div></section>`;
  },

  /**
   * The two legal documents — mentions légales and privacy policy. Same shape:
   * a hero, an optional identity table built from OWNER, then prose.
   *
   * The identity values come from OWNER, never from the content files. The
   * content files supply the row LABELS and the prose around them, so a
   * translation can never quietly restate a SIRET or an address.
   */
  doc(u, t, ui, lang, key, c) {
    // Internal links inside the prose are written as {privacy}, {legal},
    // {contact}, {coach}… and resolved here. The slugs differ per language, so
    // a hand-written relative href in a content file would be right in French
    // and quietly 404 in the other four.
    const body = t.body.replace(/\{(\w+)\}/g, (m, k) => u[k] || m);
    const L = t.rowLabels;
    const rows = key !== 'legal' ? null : [
      [L.publisher, `${OWNER.legalName} — ${OWNER.tradingName}`],
      [L.status, t.statusText],
      [L.address, OWNER.fullAddress],
      [L.siret, `${OWNER.siret} <span class="dl-note">(SIREN ${OWNER.siren})</span>`],
      [L.ape, `${OWNER.ape} — ${t.apeText}`],
      [L.vat, t.vatText],
      [L.registered, OWNER.registered],
      [L.director, OWNER.legalName],
      [L.phone, `<a href="tel:${OWNER.phoneHref}">${OWNER.phone}</a>`],
      [L.email, `<a href="mailto:${OWNER.email}">${OWNER.email}</a>`],
      [L.host, `${OWNER.host.name}, ${OWNER.host.address} — <a href="${OWNER.host.url}" target="_blank" rel="noopener">cloudflare.com</a>`],
    ];
    return `
<section class="page-hero"><div class="wrap"><div class="ph-copy reveal"><p class="eyebrow">${t.eyebrow}</p><h1>${t.h1html}</h1><p class="lead">${t.lead}</p></div></div></section>
<section class="section"><div class="wrap doc-wrap">
  ${rows ? `<h2 class="doc-h2 reveal">${t.idTitle}</h2>
  <dl class="legal-dl reveal">${rows.map(([k, v]) => `<div class="legal-row"><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : ''}
  <div class="prose reveal">${body}</div>
  <p class="doc-updated reveal">${t.updated}</p>
</div></section>`;
  },

  book(u, t, ui, lang) {
    return `
<section class="page-hero"><div class="wrap"><div class="ph-copy reveal"><p class="eyebrow">${t.eyebrow}</p><h1>${t.h1html}</h1><p class="lead">${t.lead}</p></div></div></section>
<section class="section" id="surf-sessions-wrap"><div class="wrap">
  <div class="section-head reveal"><p class="eyebrow">${t.crumb}</p><h2 class="section-title">${t.fSessionH}</h2></div>
  <section id="surf-sessions" class="surf-sessions-list reveal" data-api="${API_BASE}" data-lang="${lang}" data-empty="${t.fEmpty}" data-choose="${t.fChoose || 'Choose'}" data-selected="${t.fSelected || 'Selected ✓'}"><p class="surf-sessions-loading">${t.fLoading || 'Loading available sessions…'}</p></section>
</div></section>
<section class="section section--tint" id="surf-book"><div class="wrap surf-book-wrap">
  <form class="surf-book-form reveal" data-api="${API_BASE}" data-ok="${t.fOk}" data-err="${t.fErr}" data-sending="${t.fSending}" novalidate>
    <p class="surf-form-eyebrow eyebrow">${t.fDetailsEyebrow || t.eyebrow}</p>
    <h3 class="surf-form-title">${t.fDetailsTitle || t.fSessionH}</h3>
    <input type="hidden" name="session_id" value="">
    <input type="hidden" name="formula" value="">
    <p class="surf-book-summary" data-empty="${t.fSummaryEmpty || 'Choose a session above to continue.'}">${t.fSummaryEmpty || 'Choose a session above to continue.'}</p>

    <div class="surf-field-row">
      <div class="field surf-field-party">
        <label for="sb-party">${t.fParty}</label>
        <input id="sb-party" name="party_size" type="number" min="1" max="1" value="1" required disabled>
      </div>
      <div class="field surf-field-pack">
        <label for="sb-pack">${t.fPack}</label>
        <select id="sb-pack" name="pack_size" required disabled><option value="1">1</option></select>
      </div>
    </div>
    <div class="field"><label for="sb-name">${t.fName}</label><input id="sb-name" name="full_name" type="text" autocomplete="name" required></div>
    <div class="surf-field-row">
      <div class="field"><label for="sb-email">${t.fEmail}</label><input id="sb-email" name="email" type="email" autocomplete="email" required></div>
      <div class="field"><label for="sb-phone">${t.fPhone}</label><input id="sb-phone" name="phone" type="tel" autocomplete="tel"></div>
    </div>
    <div class="field">
      <label for="sb-lang">${t.fLang}</label>
      <select id="sb-lang" name="language">
        <option value="EN"${lang === 'en' ? ' selected' : ''}>English</option>
        <option value="FR"${lang === 'fr' ? ' selected' : ''}>Français</option>
        <option value="NL"${lang === 'nl' ? ' selected' : ''}>Nederlands</option>
      </select>
    </div>
    <div class="field"><label for="sb-remarks">${t.fRemarks}</label><textarea id="sb-remarks" name="remarks"></textarea></div>
    <label class="surf-consent"><input type="checkbox" name="marketing_consent" value="1"> <span>${t.fConsent}</span></label>
    <div class="hp" aria-hidden="true" style="position:absolute;left:-9999px;top:auto;width:1px;height:1px;overflow:hidden"><label for="sb-company">Company</label><input id="sb-company" name="_honey" type="text" tabindex="-1" autocomplete="off"><input type="hidden" name="_ts" value=""></div>
    <p class="deposit-note">${t.deposit}</p>
    <button type="submit" class="btn btn--coral surf-submit" disabled>${t.fSubmit}</button>
    <p class="form-status" role="status" aria-live="polite" hidden></p>
  </form>
</div></section>`;
  },
};
const RENDER = { home: R.home, lessons: R.lessons, coach: R.coach, stay: R.stay, rental: R.rental, contact: R.contact, hossegor: R.article, seignosse: R.article, team: R.article, learn: R.article, faq: R.faq, legal: R.doc, privacy: R.doc, book: R.book };

// Cloudflare Pages serves this for any unmatched path, at any depth, so every
// asset reference must be root-absolute. Stays noindex in every build.
function notFound() {
  const links = LANGS
    .map(l => `<a class="btn btn--ghost" href="/${l}/">${FLAG[l]} ${LANGNAME[l]}</a>`)
    .join('\n        ');
  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Page introuvable — Coco Surf School</title>
<link rel="icon" href="/assets/images/favicon-32.png" sizes="32x32" type="image/png">
<link rel="stylesheet" href="/styles.css">
</head>
<body>
<main class="section" style="min-height:70vh;display:grid;place-items:center;text-align:center">
  <div class="wrap">
    <p class="eyebrow">404</p>
    <h1 class="section-title">Page introuvable · Page not found · Pagina niet gevonden</h1>
    <p class="lead">Cette page n'existe plus — choisissez votre langue :<br>
      This page no longer exists — pick your language:</p>
    <div class="hero-cta" style="justify-content:center;flex-wrap:wrap;margin-top:1.6rem">
        ${links}
    </div>
  </div>
</main>
</body>
</html>
`;
}

async function build() {
  let n = 0;
  for (const lang of LANGS) {
    const c = C[lang];
    for (const key of EMITTED) {
      const u = urls(lang, key), t = c.pages[key];
      const main = RENDER[key](u, t, c.ui, lang, key, c);
      const html = head(lang, key, c) + '\n' + header(lang, key, c) + '\n' + crumbs(lang, key, c) + '\n<main>\n' + main + '\n</main>\n' + footer(lang, key, c);
      const dir = join(ROOT, lang, PAGES[key][lang]);
      await mkdir(dir, { recursive: true });
      await writeFile(join(dir, 'index.html'), html, 'utf8');
      n++;
    }
  }
  // sitemap + robots
  //
  // lastmod is a recrawl hint Google only respects while it stays honest, so it
  // is derived from git rather than stamped with "now": a page is generated
  // from build.mjs plus its language's content file, so its last real change is
  // the later of those two commits. If git is unavailable (a shallow CI clone,
  // an exported tarball) we emit NO lastmod rather than an invented one.
  const lastmodFor = (lang) => {
    const at = (file) => {
      try {
        return execFileSync('git', ['log', '-1', '--format=%cI', '--', file],
          { cwd: REPO, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim() || null;
      } catch { return null; }
    };
    const dates = [at('build.mjs'), at(`content/${lang}.mjs`)].filter(Boolean);
    if (!dates.length) return '';
    return dates.sort().pop();
  };
  const LASTMOD = Object.fromEntries(LANGS.map(l => [l, lastmodFor(l)]));

  const urlset = [];
  for (const key of EMITTED) for (const lang of LANGS) {
    const alts = LANGS.map(l => `    <xhtml:link rel="alternate" hreflang="${l}" href="${abs(l, key)}"/>`).join('\n');
    const lm = LASTMOD[lang] ? `\n    <lastmod>${LASTMOD[lang]}</lastmod>` : '';
    urlset.push(`  <url>\n    <loc>${abs(lang, key)}</loc>${lm}\n${alts}\n  </url>`);
  }
  await writeFile(join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urlset.join('\n')}\n</urlset>\n`);
  // Production defence-in-depth: keep crawlers off the private/internal
  // files that pages_build_output_dir="." otherwise serves publicly (they
  // are also hard-404'd in _redirects). The preview branch below must stay
  // byte-identical to `User-agent: *\nDisallow: /\n` — a test asserts this.
  const PROD_DISALLOW = [
    '/docs/', '/test/', '/scripts/', '/content/',
    '/REPORT-OWNER.md', '/README.md', '/DESIGN.md', '/build.mjs',
    '/wrangler.toml', '/.htaccess', '/.gitignore', '/.dev.vars.example',
    '/.impeccable/', '/.github/',
  ].map(p => `Disallow: ${p}`).join('\n');
  await writeFile(join(ROOT, 'robots.txt'), PROD
    ? `User-agent: *\nAllow: /\n\n${PROD_DISALLOW}\n\nSitemap: ${SITE}/sitemap.xml\n`
    : `User-agent: *\nDisallow: /\n`);
  await writeFile(join(ROOT, '404.html'), notFound());

  // llms.txt — a plain-markdown brief for AI answer engines, which quote
  // schools' prices and group sizes constantly and do better from one
  // unambiguous source than from five localised pages. Generated from the same
  // content and rate cards the pages render, so it cannot drift from them.
  if (PROD) await writeFile(join(ROOT, 'llms.txt'), llmsTxt());
  // root redirect
  await writeFile(join(ROOT, 'index.html'), `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8">${PROD ? '' : '<meta name="robots" content="noindex">'}<title>Coco Surf School</title><link rel="icon" href="assets/images/favicon-32.png" sizes="32x32" type="image/png"><script>var s={fr:1,en:1,nl:1,de:1,es:1},l=(navigator.languages||[navigator.language||'fr']),p='fr';for(var i=0;i<l.length;i++){var x=(l[i]||'').slice(0,2).toLowerCase();if(s[x]){p=x;break}}location.replace('./'+p+'/')</script></head><body><p style="font-family:sans-serif;text-align:center;padding:2rem">Coco Surf School — <a href="./fr/">Français</a> · <a href="./en/">English</a> · <a href="./nl/">Nederlands</a></p></body></html>\n`);
  await copyStaticAssets();
  console.log('Generated ' + n + ' pages + sitemap + robots + redirect'
    + (resolve(ROOT) === resolve(REPO) ? '' : ` + ${STATIC_ASSETS.length} static assets -> ${ROOT}`));
}
build().catch(e => { console.error(e); process.exit(1); });
