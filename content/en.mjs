// Coco Surf School — design-06 multipage — ENGLISH content
const CARDS = [
  { img: 'real-deluxe-group.jpg', alt: 'A small group of surfers on the beach', title: 'Deluxe group lesson', from: 'from €44', p: 'A lesson with 2 to max 6 people per instructor: the formula between group and private to progress faster. More one-on-one time with the coach.', chips: ['Small group · max 6', '±2h total', 'Gear included'] },
  { img: 'real-lesson-kids.jpg', alt: 'Students learning to surf in the white water', title: 'Group lesson', from: 'from €38', p: 'A quality lesson of 7 to 8 people with one instructor. Good vibes and great company included.', chips: ['Largest group · 7–8', '±2h total', 'Gear included'] },
  { img: 'lesson-prive.jpg', alt: 'A surfer riding a beautiful green wave', title: 'Private lesson', from: 'from €130', p: 'A lesson just for you, as a couple, with family or friends. An instructor fully dedicated to your progression.', chips: ['Your own group · 1–7', '±2h total', 'Tailor-made'] },
  { img: 'lesson-team.jpg', alt: 'Colleagues heading to the ocean with their boards', title: 'Companies &amp; team building', from: 'on request', p: 'A sporty day out with your colleagues! Team spirit, stress relief, smiles and fun all round.', chips: ['On request', 'Team bonding'] },
];
const WHO = { eyebrow: 'Who it’s for', title: 'A lesson for every surfer', lead: 'From your very first lesson to fine-tuning your surfing: Annelies adapts the lesson to your level.', points: [
  { h: 'Beginners', p: 'Never stood on a board? We start on the beach and guide you from your first wave.' },
  { h: 'Advanced surfers', p: 'Technique, manoeuvres, generating speed and positioning in the line-up. Video coaching is possible.' },
  { h: 'Children', p: 'Children from about 6, depending on the child. Wetsuits are available from size 6 years.' },
  { h: 'Adults', p: 'You are never too old to learn to surf. We adapt the pace and exercises to you.' },
  { h: 'Families', p: 'Children can take a lesson at the same time as their parents, when the parents also take a lesson.' },
  { h: 'Private lessons', p: 'A lesson just for you, as a couple, with family or with friends.' },
] };
export default {
  waText: 'Hello Coco Surf School, I’d love to book a surf lesson.',
  ui: {
    nav: { lessons: 'Lessons &amp; rates', coach: 'Coach', stay: 'Stay', rental: 'Rental', srilanka: 'Sri Lanka', contact: 'Contact', learn: 'Learn to surf', faq: 'FAQ', legal: 'Legal notice', privacy: 'Privacy' },
    navLabel: 'Main navigation', book: 'Book now', langLabel: 'Language', menuOpen: 'Open menu',
    crumbHome: 'Home', footTagline: 'Surf school in Seignosse &amp; Hossegor. Quality over quantity — small-group lessons with Annelies.', footNav: 'Explore', langWord: 'Language',
  },
  pages: {
    home: {
      whoFor: WHO,
      title: 'Coco Surf School — Learn to surf in Hossegor &amp; Seignosse',
      desc: 'Surf school in Seignosse &amp; Hossegor, France. Small-group lessons of max 6 people, calm and easy, board and wetsuit included.',
      jsonld: { '@context': 'https://schema.org', '@type': 'SportsActivityLocation', name: 'Coco Surf School', description: 'Surf school in Seignosse and Hossegor (Landes, France), small-group lessons of maximum 6 people.', url: 'https://www.coco-surfschool.com/en/', telephone: '+33647454265', email: 'cocobosurfschool@gmail.com', priceRange: '€40–€310', areaServed: ['Seignosse', 'Hossegor', 'Capbreton', 'Les Landes'], address: { '@type': 'PostalAddress', addressLocality: 'Seignosse', addressRegion: 'Landes', postalCode: '40510', addressCountry: 'FR' } },
      hero: { eyebrow: 'Mobile surf school · Landes, France', h1: 'Your surf school in <em>Seignosse, Hossegor &amp; Capbreton</em>', lead: 'Lessons, camps and coaching for all ages, from children to adults — from beginner to advanced surfer, in a small group, private or group lesson. Guided by certified coaches, board and wetsuit included. Want to really master surfing? Book a 5-day surf camp!', cta1: 'Book a lesson', cta2: 'See rates', cta3: 'Book a surf camp', facts: [{ b: '6', s: 'max / group' }, { b: '±2h', s: 'per lesson (1h30 in the water)' }, { b: '5 days', s: 'camp · 5 × 2h' }, { b: '€38', s: 'from, per person' }], imgAlt: 'Coco Surf School students facing the ocean at Seignosse', badge1: 'Surf camps', badge2: 'small group · private or group' },
      trust: [{ ic: '👥', b: 'Small groups', s: 'Max 6 in the deluxe lesson · larger group possible' }, { ic: '🏄‍♀️', b: 'Certified coaches', s: 'ISA &amp; FR qualified coaches' }, { ic: '🩱', b: 'Gear included', s: 'Board &amp; wetsuit provided' }, { ic: '📍', b: 'Mobile school', s: 'The best spot for your level' }],
      philosophy: { eyebrow: 'Our philosophy', title: 'A little school that takes the time to do it right', lead: 'Quality over quantity. Small groups, experienced coaches who love sharing their passion and plenty of water time — so you progress faster and have more fun. Good vibes guaranteed!', points: [{ h: 'Quality over quantity', p: 'Maximum 6 per group in the deluxe lesson, for more coaching and faster progression. Larger group possible.' }, { h: 'Progress in a great atmosphere', p: 'Learning to surf should be fun — good vibes guaranteed, from your first wave to your first green.' }, { h: 'The right spot, every day', p: 'A mobile school between Seignosse, Hossegor and Capbreton: we pick the best spot as close to you as possible.' }] },
      surfReport: { eyebrow: 'Live · Les Bourdaines, Seignosse', title: 'Surf report', today: 'Today', tomorrow: 'Tomorrow', air: 'Air', wave: 'Swell', water: 'Water', wind: 'Wind', uv: 'UV', tide: 'Tide', high: 'High', low: 'Low', sunrise: 'Sunrise', sunset: 'Sunset', unavailable: 'Conditions currently unavailable.' },
      lessonsT: { eyebrow: 'The formulas', title: 'Choose the lesson that suits you', lead: 'All lessons last 1h30 in the water — allow ±2h in total (travel and changing included). Board and wetsuit included. Lesson hours depend on the tide, ocean conditions and your level.', cards: CARDS, more: 'See all lessons &amp; rates' },
      spots: { eyebrow: 'Where we surf', title: 'Two of the finest spots in the Landes', lead: 'A mobile school between Seignosse, Hossegor and Capbreton — we choose the best spot for your level and the conditions of the day.', hossegor: { alt: 'The surf beaches of Hossegor', h: 'Surf in Hossegor', p: 'Renowned beach breaks, a surf town and lessons for every level.' }, seignosse: { alt: 'Les Bourdaines beach in Seignosse', h: 'Surf in Seignosse', p: 'Our summer camp at Les Bourdaines — gentle waves, perfect for beginners.' } },
      reviews: { eyebrow: 'Reviews', title: 'They surfed with us', sub: '5.0 · Verified Google reviews', cta: 'View on Google' },
      coachT: { alt: 'Annelies, Coco Surf School coach, riding a wave', eyebrow: 'Your coach', title: 'Annelies, aka “Bo”', quote: '“Surfing is one of the most beautiful discoveries of my life.”', p: 'A surf instructor qualified by ISA & FR, sports teacher and lifelong athlete. After ten years travelling and surfing, Annelies settled in Seignosse to open a calm, human-sized school. Progress in a great atmosphere — good vibes guaranteed!', cta: 'Meet Annelies' },
      sriT: { alt: 'The Sri Lankan family on the south coast', eyebrow: 'Surf camp · Sri Lanka', title: 'Sri Lanka, with family', p: 'Spend the winter on the south coast, with our Sri Lankan family, 100 m from Midigama beach. Home cooking, a jungle garden and gentle waves — the real Sri Lanka.', cta: 'Discover the camp' },
      cta: { h: 'Fancy surfing with us?', p: 'Small groups, all levels, board & wetsuit included. Write to us — we’ll be happy to reply.', b1: 'Book a lesson', b2: 'Message us on WhatsApp' },
    },
    lessons: {
      whoFor: WHO,
      title: 'Surf lessons &amp; rates — Coco Surf School Hossegor &amp; Seignosse', desc: 'Surf lessons in the Landes: deluxe group (max 6) from €44, group from €38, private from €130. Board & wetsuit included, 1h30.', h1: 'Surf lessons', crumb: 'Lessons & rates',
      eyebrow: 'The formulas &amp; rates', h1html: 'Choose the lesson that <em>suits you</em>', lead: 'All lessons last 1h30 in the water — allow ±2h in total (travel and changing included). Board and wetsuit included. Lesson hours depend on the tide, ocean conditions and your level.', cta1: 'Book a lesson', cta2: 'Message us on WhatsApp',
      cards: CARDS, note: '<strong>Good to know —</strong> board and wetsuit are always included. Duration: 1h30 per session — allow ±2h in total (travel and changing included).',
      rates: { eyebrow: 'Rates', title: 'Clear prices, all included', lead: 'Board and wetsuit included · ±2h per lesson (1h30 in the water) · “pp” = per person.', cards: [
        { featured: true, h: 'Deluxe group', flag: 'Most popular', sub: 'One instructor for up to 6 people (min. 2).', lines: [['1 lesson', '€52 pp'], ['Little surf trip (3 lessons)', '€138 pp'], ['5-day camp (5 lessons)', '€220 pp'], ['Family discount (3 sign-ups)', '€215 pp']], incl: '2 or 4 lessons also possible · Board &amp; wetsuit included · ±2h (1h30 in the water)' },
        { h: 'Group', sub: 'Larger groups — one instructor for up to 8 (min. 3 to run a class).', lines: [['1 lesson', '€40 pp'], ['Little surf trip (3 lessons)', '€115 pp'], ['5-day camp (5 lessons)', '€180 pp']], incl: '2 or 4 lessons also possible · Board &amp; wetsuit included · ±2h (1h30 in the water)' },
        { h: 'Private lessons', sub: 'Board &amp; wetsuit included · ±2h total (~1h15 coaching in the water).', lines: [['1 person', '€130 <small>Jul–Aug: €180</small>'], ['2 people', '€170 <small>Jul–Aug: €220</small>'], ['3 people', '€240 <small>Jul–Aug: €260</small>'], ['4 people', '€290'], ['5 to 7 people', '€310']], incl: 'A private instructor just for you' },
      ], extra: [{ h: 'Surf guiding', p: 'Discover other beaches of Seignosse, Hossegor or Capbreton — it takes 5–6 hours (2 surf sessions). Rates on demand.' }, { h: 'Booking &amp; payment', p: 'A 30% deposit is requested on booking. Payment by bank transfer or cash.' }] },
    },
    coach: {
      title: 'Your coach Annelies — Coco Surf School Hossegor', desc: 'Meet Annelies (“Bo”), a surf instructor qualified by ISA & FR and founder of Coco Surf School in Hossegor/Seignosse.', h1: 'Your coach', crumb: 'Coach', imgAlt: 'Annelies, coach and founder of Coco Surf School, smiling portrait', eyebrow: 'Your coach',
      quote: '“Surfing changed my life: a new world opened up! Sports and coaching are my life.”',
      body: ['Annelies is here to introduce you to surfing or help you progress! A fan of surfing and many other sports, born in Belgium where she trained at a high level in trampoline, she discovered surfing at 16 on a family holiday in Soustons.', 'After a Master in Physical Education she followed her dream and went surfing, snowboarding and working around the world: Australia, New Zealand, USA, Indonesia, Sri Lanka, Fiji, Morocco… “After my life as a competitor, it was so logical to become a sports, surf and snowboard teacher.”', 'After 10 years of travelling, the ocean called her back and she settled in Seignosse. “I had the honour of working with the Hossegor Surf Club; today I’m delighted to welcome you to my own school. Coco Surf School focuses on quality, not quantity. That’s why we offer the deluxe formula: small-group lessons of maximum 6 people per instructor.”'],
      dipTitle: 'Diplomas &amp; certifications', diplomas: [['2000', 'Initiator Snowboard (VSSF)'], ['2003', 'Master in Physical Education, KU Leuven'], ['2003', 'Teacher degree, KU Leuven'], ['2003', 'Trainer A fitness &amp; personal trainer, VTS'], ['2006', 'Level 2 Snowboard, ASI (US)'], ['2009', 'Level 1 ISA Surf Coach &amp; Lifeguard'], ['2013', 'Carte professionnelle Éducateur Sportif Surf (FR)'], ['2020', 'International Surf Judge, ISA'], ['2021', 'PSE1 First Aid, Hossegor']], cta: 'Book a lesson with Annelies',
    },
    stay: {
      title: 'Where to stay — Accommodation near Coco Surf School, Seignosse', desc: 'Places to stay near Coco Surf School in Seignosse & Hossegor: Maison Irene, Villa & Maison de la Dune, Board & Breakfast and campsites.', h1: 'Where to stay', crumb: 'Stay',
      eyebrow: 'Where to stay', h1html: 'Places to stay right <em>next to</em> the school', lead: 'A few trusted addresses to drop your bags a stone’s throw from the ocean.',
      cards: [
        { pin: 'Seignosse · Les Bourdaines', h: 'Maison Irene', p: '8 people, 3 bedrooms + sofa bed, 2 bathrooms, large terrace with Jacuzzi. 100 m from the beach and the school. Airbnb listing available.', href: 'mailto:tudela_sire@hotmail.com', link: 'Contact Irene' },
        { pin: 'Seignosse', h: 'Villa de la Dune', p: 'A spacious holiday villa in Seignosse, a stone’s throw from the beaches and the school.', href: 'https://villadeladune-seignosse.fr', link: 'villadeladune-seignosse.fr' },
        { pin: 'Seignosse', h: 'Maison de la Dune', p: 'A charming holiday house in Seignosse, close to the spots and the centre.', href: 'https://maisondeladune-seignosse.fr', link: 'maisondeladune-seignosse.fr' },
        { pin: 'Labenne Océan', h: 'Board &amp; Breakfast', p: 'Anton welcomes you in his beautiful house with pool — rent it fully for up to 20 people, or surf-camp-style guest rooms.', href: 'https://boardnbreakfast.com', link: 'boardnbreakfast.com' },
        { pin: 'Seignosse', h: 'Campsites', p: 'Several campsites nearby, great in summer: Natureo, Les Maritimes and Les Oyats.', href: 'https://seignosse-tourisme.com', link: 'See the campsites' },
        { pin: 'Seignosse tourist office', h: 'More options', p: 'Find more accommodation and good tips through the Seignosse tourist office.', href: 'https://seignosse-tourisme.com', link: 'seignosse-tourisme.com' },
      ],
    },
    // Unused: no PAGES entry, so no page is emitted from this block. Kept as
    // translated copy in case the Sri Lanka trip comes back. The four images it
    // referenced were deleted; restore them before re-enabling.
    srilanka: {
      title: 'Sri Lanka surf camp — Midigama with Coco Surf School', desc: 'Join Coco Surf School on the south coast of Sri Lanka. Family house 100 m from Midigama beach — Lazy Left & Rams.', h1: 'Sri Lanka surf camp', crumb: 'Sri Lanka', bannerAlt: 'Sunset on the south coast of Sri Lanka', eyebrow: 'Surf camp',
      h1: 'Sri Lanka, with family',
      body: ['Your family stay on the beautiful south coast of Sri Lanka! We spend our winters with Budhika, Manori and Passandi, who have become our Sri Lankan family. Since Budhika lost his leg in a bus accident, the family relies completely on the income of the guesthouse; we help them develop the business. You can stay with them all year round!', 'The house is 100 m from the beach of Midigama — “Lazy Left” and “Rams” are your home spots. You’ll experience the real Sri Lanka: a home-made breakfast in the jungle garden, among squirrels, peacocks, monkeys and coconut palms. Manori is known for her cuisine — coconut rotti and egg hoppers for breakfast, rice &amp; curry for dinner. Ayurvedic massage on request.'],
      cta: 'Learn more about the camp', g1: 'Surfing a wave at Midigama, Sri Lanka', g2: 'Budhika, Manori and Passandi, the Sri Lankan family', g3: 'A peacock on the roof of the house in Sri Lanka',
    },
    rental: {
      title: 'Rental — surfboards &amp; wetsuits | Coco Surf School', desc: 'Rent a surfboard or wetsuit at Coco Surf School in Seignosse &amp; Hossegor — from 2 hours to a week.', h1: 'Rental', crumb: 'Rental',
      eyebrow: 'Rental', h1html: 'Rent your <em>gear</em>', lead: 'Rent your surfboard or wetsuit from us — from 2 hours to a full week. Pick-up on site.',
      board: 'Surf (board only)', wetsuit: 'Wetsuit',
      cols1: ['Rate', '2h', '½ day', '1 day', '2 days'], cols2: ['Rate', '3 days', '4 days', '5 days', '6 days', '1 week'],
      rows1: { board: ['€15', '€20', '€30', '€50'], wetsuit: ['€10', '€10', '€15', '€25'] },
      rows2: { board: ['€70', '€80', '€90', '€100', '€110'], wetsuit: ['€35', '€45', '€55', '€65', '€70'] },
      note: '<strong>Good to know —</strong> rental on site. Just ask when you book or via WhatsApp.', cta: 'Reserve your gear',
    },
    contact: {
      title: 'Contact &amp; booking — Coco Surf School Hossegor &amp; Seignosse', desc: 'Book your surf lesson at Coco Surf School. Phone +33 6 47 45 42 65, email cocobosurfschool@gmail.com. 30% deposit.', h1: 'Contact', crumb: 'Contact',
      eyebrow: 'Contact', lead: 'The school welcomes you in Seignosse, Hossegor and Capbreton. Write to us to book your lesson or ask a question — we’ll be happy to reply.',
      phone: 'Phone', where: 'Where', deposit: 'A 30% deposit is requested on booking. Payment by bank transfer or cash.', fName: 'Name', fEmail: 'Email', fMsg: 'Message', fPlaceholder: 'Which lesson interests you? How many people? Which dates?', send: 'Send', fSending: 'Sending…', fOk: 'Thanks! We’ll be in touch soon.', fErr: 'Something went wrong. Please email us at cocobosurfschool@gmail.com.', faqTitle: 'Frequently asked questions',
      fConsent: 'I’d like to get occasional news from the school (new dates, offers). Optional.',
      fPrivacy: 'Your name, email and message are used to answer your enquiry and kept for two years. Details:',
      faqMore: 'See all frequently asked questions',
      h1: 'Come surf with Coco Surf School',
      faq: [
        { q: 'Where do the surf lessons take place?', a: 'Coco Surf School is a mobile school between Hossegor and Seignosse: the best spot is chosen for your level and the conditions. In summer the school is based at Seignosse, Les Bourdaines.' },
        { q: 'How many people are there per lesson?', a: 'Quality over quantity: maximum 6 people per instructor (8 on request), for more coaching and faster progression.' },
        { q: 'Is the equipment included?', a: 'Yes, board and wetsuit are included in every lesson. Each lesson lasts 1h30.' },
        { q: 'How do I book and pay?', a: 'A 30% deposit is requested on booking. Payment is by bank transfer or cash.' },
        { q: 'Do I need to know how to surf already?', a: 'No. Annelies welcomes beginners as well as surfers who want to progress.' },
      ],
    },
    hossegor: {
      title: 'Surf lessons in Hossegor — Coco Surf School | All levels', desc: 'Surf lessons in Hossegor with Coco Surf School. Small groups (max 6), board & wetsuit included, ISA-qualified coach.', h1: 'Surf lessons in Hossegor', crumb: 'Surf in Hossegor', ogImage: 'owner-hossegor-page.jpg',
      eyebrow: 'Landes · France', h1html: 'Surf lessons in <em>Hossegor</em>', lead: 'Come surf with us in Hossegor! Learn to surf in one of the most renowned surf towns in Europe. Small groups of 6 maximum in the deluxe formula, board and wetsuit included, with certified coaches.', cta1: 'Book a lesson', cta2: 'See rates', img: 'owner-hossegor-page.jpg', imgAlt: 'Surfers on a Hossegor beach',
      body: '<p class="lead">Hossegor is the heart of surfing in the Landes, a reference for beach breaks in Europe. Coco Surf School is a mobile school between Hossegor and Seignosse: we choose the best spot for your level and the conditions of the day.</p><h2>Why learn in Hossegor?</h2><ul class="ticks"><li>Atlantic beach breaks suited to every level, from white water for beginners to punchier peaks.</li><li>A town built around surfing, ideal for a stay with your feet in the water.</li><li>Wide sandy beaches a stone’s throw from the ocean.</li></ul><h2>Lessons for every level</h2><p>Never surfed, or want to progress? Every session adapts to you. Lessons last 1h30, board and wetsuit included, in groups of 6 maximum (8 on request).</p><h2>Good to know</h2><p>The best spot — Hossegor, Seignosse or Capbreton — is chosen based on the tide and wave conditions. In summer the school is based at Seignosse, Les Bourdaines.</p>',
      aside: { h: 'Book in Hossegor', p: 'Small groups · all levels · gear included.', b1: 'Book a lesson', b2: 'WhatsApp' },
    },
    seignosse: {
      title: 'Surf lessons in Seignosse — Coco Surf School | Les Bourdaines', desc: 'Surf lessons in Seignosse (Les Bourdaines) with Coco Surf School. Gentle waves for beginners, small groups (max 6), gear included.', h1: 'Surf lessons in Seignosse', crumb: 'Surf in Seignosse', ogImage: 'a29fce_571dd78100a24c038429f1bfaf22b936.jpg',
      eyebrow: 'Landes · France', h1html: 'Surf lessons in <em>Seignosse</em>', lead: 'Our summer camp at Les Bourdaines: fun, gentle sandy beach breaks, perfect for learning. Small groups of 6 maximum, board and wetsuit included.', cta1: 'Book a lesson', cta2: 'See rates', img: 'a29fce_571dd78100a24c038429f1bfaf22b936.jpg', imgAlt: 'Les Bourdaines beach in Seignosse',
      body: '<p class="lead">Seignosse, just north of Hossegor, offers some of the most welcoming beaches in the Landes. In summer, Coco Surf School is based at Les Bourdaines — a wide sandy beach where the white water is ideal for your first waves.</p><h2>Why learn in Seignosse?</h2><ul class="ticks"><li>Sandy beach breaks at Les Bourdaines, gentle for beginners and intermediates.</li><li>A calmer, more natural setting than the town beaches.</li><li>The school’s summer camp: lessons easy to organise.</li></ul><h2>Lessons for every level</h2><p>From your first waves in the white water to your first take-offs on the green wave, every session adapts to you. Lessons last 1h30, board and wetsuit included, in small groups of 6 maximum. Larger groups are of course possible too.</p><h2>Good to know</h2><p>A mobile school between Seignosse, Hossegor and Capbreton: we choose the best spot for your level and the conditions of the day.</p>',
      aside: { h: 'Book in Seignosse', p: 'Small groups · all levels · gear included.', b1: 'Book a lesson', b2: 'WhatsApp' },
    },
    team: {
      title: 'Surf team building in the Landes — Coco Surf School', desc: 'Surf team building in Hossegor & Seignosse. A day out with colleagues: team spirit, stress relief and smiles guaranteed. Rates on request.', h1: 'Team building', crumb: 'Team building', ogImage: 'owner-team-new.jpg',
      eyebrow: 'Companies · Landes', h1html: 'Surf <em>team building</em>', lead: 'Go for a surf with your colleagues! Team spirit, stress relief, smiles and fun all round — a sporty day in the ocean in Seignosse, Hossegor or Capbreton.', cta1: 'Request a quote', cta2: 'See rates', img: 'owner-team-new.jpg', imgAlt: 'Colleagues heading to the ocean with their boards',
      body: '<p class="lead">Fancy a different team activity in the Landes? Take your team surfing. A shared challenge in the ocean is one of the finest ways to build bonds — and everyone comes out of the water with a smile.</p><h2>Why surf as a team?</h2><ul class="ticks"><li><strong>Team spirit</strong> — a first shared experience where you cheer each other on.</li><li><strong>Stress relief</strong> — nothing clears the mind like the ocean and the fresh air.</li><li><strong>Accessible to all</strong> — no experience required, fun guaranteed.</li></ul><h2>How it works</h2><p>Sessions are led by Annelies, a certified coach, board and wetsuit included. We can host large groups of up to 32 people at once. We adapt the format to your group and choose the best beach between Seignosse, Hossegor and Capbreton. Rates on request.</p>',
      aside: { h: 'Organise your day', p: 'Tell us your group size and dates — a tailor-made quote.', b1: 'Request a quote', b2: 'WhatsApp' },
    },
    learn: {
      title: 'Learn to surf — Beginner lessons in Hossegor &amp; Seignosse', desc: 'Never surfed? Learn to surf with Coco Surf School. How your first lesson works, what’s included and how you progress in small groups of 6.', h1: 'Learn to surf', crumb: 'Learn to surf', ogImage: 'a29fce_4b942950b2834ef2ad4e3191df3d547a.jpg',
      eyebrow: 'For beginners', h1html: 'Learn to <em>surf</em>', lead: 'Never surfed? No worries. Here’s exactly how your first lesson works, what’s included and how quickly you progress.', cta1: 'Book your first lesson', cta2: 'See rates', img: 'a29fce_4b942950b2834ef2ad4e3191df3d547a.jpg', imgAlt: 'Students learning to surf in the white water',
      body: '<p class="lead">Surfing is one of the finest feelings there is — and you don’t need experience to start. At Coco Surf School you learn in a small group of 6 maximum, so the coach is with you from your very first wave.</p><h2>Your first lesson, step by step</h2><p>A lesson lasts 1h30 in the water — allow ±2h in total. We start on the beach with a warm-up and the basics — lying on the board, paddling, standing up. Then we head into the white water (the already-broken waves, near the shore), the safest and easiest place for your first rides. Most beginners get to their feet within the first few lessons.</p><h2>What’s included</h2><ul class="ticks"><li>Board and wetsuit — always included.</li><li>A certified coach, in a group of 6 maximum (8 on request).</li><li>The most beginner-friendly beach, chosen for the conditions of the day.</li></ul><h2>What to bring</h2><p>A swimsuit under the wetsuit, a towel, sunscreen and water. We take care of the rest.</p><h2>How quickly do you progress?</h2><p>Small groups = more coaching and faster progression. A <strong>little surf trip (3 lessons)</strong> or a <strong>5-day camp</strong> helps you really take off.</p>',
      aside: { h: 'Your first lesson', p: 'Small groups · all levels · gear included · 1h30.', b1: 'Book a lesson', b2: 'WhatsApp' },
    },
    faq: {
      title: 'Learning to surf — frequently asked questions | Coco Surf School', desc: 'Do you need to swim? From what age? How many lessons before you stand up? Annelies answers the questions beginners ask before their first surf lesson.', h1: 'Frequently asked questions', crumb: 'FAQ',
      eyebrow: 'You are wondering…', h1html: 'The questions <em>everyone</em> asks', lead: 'These answers are Annelies’s own, the way she explains it on the phone. If your question is not here, just write to us.',
      cta1: 'Book a lesson', cta2: 'See the prices',
      outro: 'Another question? Send us a message — we always reply.',
      faq: [
        { g: 'Before you start', q: 'Do you need to be able to swim to take a surf lesson?', a: 'As an adult, yes: you need to be able to swim. For very young children, from 5 to 9, it is not necessary — at that age we stay in the whitewater close to shore and we never go into deep water anyway.' },
        { g: 'Before you start', q: 'From what age can children join a lesson?', a: 'Normally from 6, but it really depends on the child. Wetsuits are available from size 6 years.' },
        { g: 'Before you start', q: 'Am I too old to learn to surf?', a: 'You are never too old to learn to surf. Many of my students start after 40 or 50 and have the time of their lives. Do not hesitate: with the right coaching we have an enormous amount of fun. It is not about being the best, it is about enjoying yourself — as we say, the best surfer is the one having the most fun. Surfers from 5 to 120 welcome.' },
        { g: 'Before you start', q: 'How can I prepare for my surf lessons?', a: 'The fitter you are, the easier learning to surf becomes. You can prepare by training in a gym with a personal coach beforehand, or simply by swimming regularly before you come.' },
        { g: 'Your lesson', q: 'How many lessons before I can stand up on a wave?', a: 'We recommend a minimum of 3 lessons to get standing up in the whitewater reliably, and a 5-day course if you really want to master it — with, at the end of the course, the chance to surf your first unbroken wave.' },
        { g: 'Your lesson', q: 'What should I bring to a surf lesson?', a: 'Your swimsuit or boardshorts, sun cream, water and your good vibes. The board and the wetsuit are provided.' },
        { g: 'Your lesson', q: 'What happens if the weather is bad or the sea is too rough?', a: 'In bad weather lessons go ahead: you are going to get wet anyway, and rain is not a problem. If the waves are too big — red flag — the lesson is moved to another day, or refunded if moving it is not possible.' },
        { g: 'Where and when', q: 'What is the best time of year to learn to surf in the Landes?', a: 'The summer months are the warmest, with nice small waves and warm water. May, June and September are very good too. In April and November you can certainly still surf, but the water is cooler and the temperatures are less predictable.' },
        { g: 'Where and when', q: 'When is the surf school open?', a: 'We teach from April through November, every day of the week. Times depend on the tide, the ocean conditions and your level, so they are agreed with you when you book.' },
        { g: 'Where and when', q: 'Why is Les Bourdaines in Seignosse so good for beginners?', a: 'Les Bourdaines is a beach with a gentle sandbank and long whitewater waves — exactly what you need to learn to surf safely. For your first waves you go no deeper than hip height, and there are no rocks. It is also an excellent beach for experienced surfers: there is something for everyone.' },
        { g: 'Where and when', q: 'What is the difference between Hossegor and Seignosse for a beginner?', a: 'Seignosse has more beaches, so there is often more room to surf. Hossegor is excellent on days when the waves in Seignosse are too big: one of its beaches takes smaller waves on those days, and that is where we arrange to meet. That is the advantage of being a mobile surf school.' },
      ],
    },
    legal: {
      title: 'Legal notice — Coco Surf School', desc: 'Legal notice for coco-surfschool.com: publisher, SIRET registration, hosting provider and terms of use.', h1: 'Legal notice', crumb: 'Legal notice',
      eyebrow: 'Legal information', h1html: 'Legal <em>notice</em>', lead: 'Who publishes this site, and how to reach us.',
      idTitle: 'Site publisher',
      rowLabels: { publisher: 'Publisher', status: 'Legal form', address: 'Address', siret: 'SIRET', ape: 'APE / NAF code', vat: 'VAT', registered: 'Registered', director: 'Publication director', phone: 'Phone', email: 'Email', host: 'Hosting provider' },
      statusText: 'Sole trader — auto-entrepreneur, liberal profession (France)',
      apeText: 'Sports and recreation instruction',
      vatText: 'VAT not applicable, article 293 B of the French General Tax Code',
      body: `<h2>Regulated activity</h2>
<p>Teaching surfing for payment is a regulated activity in France. Annelies Debo holds a carte professionnelle d’éducateur sportif (surf) and the PSE1 first-aid certificate, as well as a Master in Physical Education and an ISA surf coaching qualification. The details are on the <a href="{coach}">Coach</a> page.</p>
<h2>Intellectual property</h2>
<p>All content on this site — text, photographs, logo and graphic elements — belongs to Coco Surf School unless stated otherwise. Reproduction or reuse, in whole or in part, without prior written permission is not allowed.</p>
<h2>Personal data</h2>
<p>Anything you send us through the contact form is handled as described in our <a href="{privacy}">privacy policy</a>.</p>
<h2>Complaints</h2>
<p>If something goes wrong, write to us first — we always look for an amicable solution. You can reach us by email or phone via the <a href="{contact}">Contact</a> page.</p>
<h2>Credits</h2>
<p>Tide times: calculated by us from the Boucau-Bayonne tide gauge records (<a href="https://doi.org/10.17183/REFMAR#RONIM">REFMAR</a> – Shom, Licence Ouverte 2.0). Weather and swell: Open-Meteo. Photographs: Coco Surf School.</p>`,
      updated: 'Last updated: 21 August 2026.',
    },
    privacy: {
      title: 'Privacy policy — Coco Surf School', desc: 'What happens to your message: what we collect, how long we keep it, which processors are involved and what your rights are. This site sets no cookies.', h1: 'Privacy policy', crumb: 'Privacy',
      eyebrow: 'Your data', h1html: 'Privacy <em>policy</em>', lead: 'This site sets no cookies and does not track you. Here, in plain language, is what happens to what you write to us.',
      body: `<h2>Who is responsible for your data?</h2>
<p>Annelies Debo, trading as Coco Surf School, 47 E avenue de la Marquèze, 40510 Seignosse, France. Questions? <a href="mailto:cocobosurfschool@gmail.com">cocobosurfschool@gmail.com</a>. The full details are in the <a href="{legal}">legal notice</a>.</p>
<h2>What do we collect?</h2>
<p>Only what you type into the contact form yourself: your name, your email address and your message. Nothing else. There is no account on this site, no profile and no advertising tracking.</p>
<h2>Why, and on what legal basis?</h2>
<ul class="ticks">
<li><strong>To answer your enquiry</strong> and prepare your booking — legal basis: steps taken at your request before entering into a contract (GDPR art. 6.1.b).</li>
<li><strong>To send you occasional news from the school</strong>, such as new dates or an offer — only if you ticked the box for it. Legal basis: your consent (GDPR art. 6.1.a). You can withdraw it at any time, simply by replying to one of our emails.</li>
</ul>
<h2>How long do we keep it?</h2>
<p><strong>Two years</strong> from our last exchange. After that your message and your details are deleted. If you signed up for news from the school, we keep your address until you unsubscribe.</p>
<h2>Who else sees it?</h2>
<p>Two technical providers, and nobody else. Your data is never sold, rented or traded.</p>
<ul class="ticks">
<li><strong>Resend</strong> delivers the form message to our mailbox. It is based in the United States; the transfer is covered by the European Commission’s standard contractual clauses.</li>
<li><strong>Cloudflare</strong> hosts and serves the site. Cloudflare processes your IP address for site security and abuse protection.</li>
</ul>
<h2>The surf report on the home page</h2>
<p>The home page shows today’s conditions at Les Bourdaines. Your browser requests that data directly from <strong>Open-Meteo</strong>, which means your IP address reaches that service. Open-Meteo sets no cookies and builds no visitor profile. The tide times, by contrast, are pre-loaded on our own server and involve no external call at all.</p>
<h2>Cookies</h2>
<p>This site sets <strong>no cookies</strong>, uses no local storage, and embeds no analytics, advertising pixels or third-party content. That is also why you are not asked to accept a consent banner.</p>
<h2>Your rights</h2>
<p>You have the right of access, rectification, erasure, restriction, objection and portability, and the right to withdraw your consent at any time. Write to <a href="mailto:cocobosurfschool@gmail.com">cocobosurfschool@gmail.com</a> and we will reply within one month.</p>
<p>If our answer does not satisfy you, you can lodge a complaint with the French data protection authority CNIL, 3 place de Fontenoy, TSA 80715, 75334 Paris Cedex 07 — <a href="https://www.cnil.fr" target="_blank" rel="noopener">cnil.fr</a> — or with the authority in your own country.</p>`,
      updated: 'Last updated: 21 August 2026.',
    },
    book: {
      title: 'Book a surf lesson — Coco Surf School', desc: 'Book your surf lesson online at Coco Surf School: pick a session, your party size and your formula.', h1: 'Book a lesson', crumb: 'Book',
      eyebrow: 'Online booking', h1html: 'Book your <em>surf lesson</em>', lead: 'Choose a session below, then fill in your details. A 30% deposit is required to confirm your booking.',
      fSessionH: 'Choose a session', fParty: 'Party size', fPack: 'Number of lessons', fName: 'Full name', fEmail: 'Email', fPhone: 'Phone', fLang: 'Preferred language',
      fConsent: 'I’d like to receive information about my lessons and offers by email', fRemarks: 'Remarks (optional)', fSubmit: 'Book now', fSending: 'Sending…',
      fOk: 'Thanks! Your booking is confirmed.', fErr: 'Something went wrong. Please try again or contact us directly.', fEmpty: 'No sessions available right now.',
      deposit: 'A 30% deposit is required to confirm your booking. Payment by bank transfer or cash.',
    },
  },
};
