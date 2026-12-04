// Coco Surf School — design-06 multipage — DUTCH (Flemish) content
const CARDS = [
  { img: 'real-deluxe-group.jpg', alt: 'Een klein groepje surfers op het strand', title: 'Deluxe groepsles', from: 'vanaf €44', p: 'Eén coach voor 2 tot max 6 personen: de formule tussen groep en privé om sneller te vorderen. Meer tijd met de coach.', chips: ['Kleine groep · max 6', '±2u totaal', 'Materiaal inbegrepen'] },
  { img: 'real-lesson-kids.jpg', alt: 'Leerlingen die leren surfen in het witwater', title: 'Groepsles', from: 'vanaf €38', p: 'Een kwaliteitsvolle les met 7 tot max 8 personen en één lesgever. Sfeer en plezier inbegrepen.', chips: ['Grootste groep · 7–8', '±2u totaal', 'Materiaal inbegrepen'] },
  { img: 'lesson-prive.jpg', alt: 'Een surfer op een mooie groene golf', title: 'Privéles', from: 'vanaf €130', p: 'Een les helemaal voor jou, als koppel, met de familie of met vrienden. Een lesgever die zich volledig op jouw progressie richt.', chips: ['Je eigen groep · 1–7', '±2u totaal', 'Op maat'] },
  { img: 'lesson-team.jpg', alt: 'Collega’s op weg naar de oceaan met hun planken', title: 'Bedrijven &amp; teambuilding', from: 'op aanvraag', p: 'Een sportief uitje met de collega’s! Teamspirit, stress onladen, glimlachen én fun gegarandeerd.', chips: ['Op aanvraag', 'Teamspirit'] },
];
const WHO = { eyebrow: 'Voor wie?', title: 'Een les voor elke surfer', lead: 'Van je allereerste les tot verfijnen: Annelies past de les aan je niveau aan.', points: [
  { h: 'Beginners', p: 'Nog nooit op een board gestaan? We starten op het strand en begeleiden je vanaf je eerste golf.' },
  { h: 'Gevorderden', p: 'Techniek, manoeuvres, snelheid maken en positionering in de line-up. Mogelijk met videocoaching.' },
  { h: 'Kinderen', p: 'Kinderen vanaf 6 jaar, afhankelijk van het kind. Wetsuits zijn beschikbaar vanaf maat 6 jaar.' },
  { h: 'Volwassenen', p: 'Je bent nooit te oud om te leren surfen. Tempo en oefeningen passen we aan jou aan.' },
  { h: 'Gezinnen', p: 'Kinderen kunnen tegelijk met hun ouders les volgen, als de ouders ook een les nemen.' },
  { h: 'Privélessen', p: 'Een les enkel voor jou, met z’n tweeën, met het gezin of met vrienden.' },
] };
export default {
  waText: 'Hallo Coco Surf School, ik wil graag een surfles boeken.',
  ui: {
    nav: { lessons: 'Lessen &amp; tarieven', coach: 'Coach', stay: 'Verblijf', rental: 'Verhuur', srilanka: 'Sri Lanka', contact: 'Contact', learn: 'Leren surfen', faq: 'Veelgestelde vragen', legal: 'Wettelijke vermeldingen', privacy: 'Privacy' },
    navLabel: 'Hoofdnavigatie', book: 'Boek nu', langLabel: 'Taalkeuze', menuOpen: 'Menu openen',
    crumbHome: 'Home', footTagline: 'Surfschool in Seignosse &amp; Hossegor. Kwaliteit boven kwantiteit — lessen in kleine groepjes met Annelies.', footNav: 'Ontdek', langWord: 'Taal',
  },
  pages: {
    home: {
      whoFor: WHO,
      title: 'Coco Surf School — Leer surfen in Hossegor &amp; Seignosse',
      desc: 'Surfschool in Seignosse &amp; Hossegor, Frankrijk. Lessen in kleine groepjes van max 6 personen, rustig en op maat, board en wetsuit inbegrepen.',
      jsonld: { '@context': 'https://schema.org', '@type': 'SportsActivityLocation', name: 'Coco Surf School', description: 'Surfschool in Seignosse en Hossegor (Landes, Frankrijk), lessen in kleine groepjes van maximum 6 personen.', url: 'https://www.coco-surfschool.com/nl/', telephone: '+33647454265', email: 'cocobosurfschool@gmail.com', priceRange: '€40–€310', areaServed: ['Seignosse', 'Hossegor', 'Capbreton', 'Les Landes'], address: { '@type': 'PostalAddress', addressLocality: 'Seignosse', addressRegion: 'Landes', postalCode: '40510', addressCountry: 'FR' } },
      hero: { eyebrow: 'Mobiele surfschool · Landes, Frankrijk', h1: 'Uw surfschool in <em>Seignosse, Hossegor &amp; Capbreton</em>', lead: 'Lessen, stages en coaching voor elke leeftijd, van kinderen tot volwassenen — van beginner tot gevorderde surfer, in kleine groep, privé of groepsles. Begeleiding door gediplomeerde coaches, board en wetsuit inbegrepen. Wil je het surfen echt onder de knie krijgen? Boek dan een 5-daagse surfstage!', cta1: 'Boek een les', cta2: 'Bekijk tarieven', cta3: 'Boek een surfstage', facts: [{ b: '6', s: 'max / groep' }, { b: '±2u', s: 'per les (1u30 in het water)' }, { b: '5 dagen', s: 'stage · 5 × 2u' }, { b: '€38', s: 'vanaf, p.p.' }], imgAlt: 'Leerlingen van Coco Surf School kijken uit over de oceaan in Seignosse', badge1: 'Surfstages', badge2: 'kleine groep · privé of groep' },
      trust: [{ ic: '👥', b: 'Kleine groepjes', s: 'Max 6 in de deluxe les · grotere groep mogelijk' }, { ic: '🏄‍♀️', b: 'Gediplomeerde coaches', s: 'ISA en FR gebrevetteerde coaches' }, { ic: '🩱', b: 'Materiaal inbegrepen', s: 'Board &amp; wetsuit voorzien' }, { ic: '📍', b: 'Mobiele school', s: 'De beste spot voor jouw niveau' }],
      philosophy: { eyebrow: 'Onze filosofie', title: 'Een schooltje dat de tijd neemt om het goed te doen', lead: 'Kwaliteit boven kwantiteit. Kleine groepjes, ervaren coaches die graag hun passie met je delen en veel watertijd — zodat je sneller vordert én meer plezier maakt. Good vibes verzekerd!', points: [{ h: 'Kwaliteit boven kwantiteit', p: 'Maximum 6 per groep in de deluxe les, voor meer coaching en snellere progressie. Grotere groep is mogelijk.' }, { h: 'Vooruitgang in een toffe sfeer', p: 'Leren surfen moet fun zijn — good vibes verzekerd, van je eerste golf tot je eerste green.' }, { h: 'De juiste spot, elke dag', p: 'Mobiele school tussen Seignosse, Hossegor en Capbreton: we kiezen de beste spot zo dicht mogelijk bij jou in de buurt.' }] },
      surfReport: { eyebrow: 'Live · Les Bourdaines, Seignosse', title: 'Surf report', today: 'Vandaag', tomorrow: 'Morgen', air: 'Lucht', wave: 'Golf', water: 'Water', wind: 'Wind', uv: 'UV', tide: 'Getij', high: 'Hoog', low: 'Laag', sunrise: 'Op', sunset: 'Onder', unavailable: 'Condities momenteel niet beschikbaar.' },
      lessonsT: { eyebrow: 'De formules', title: 'Kies de les die bij jou past', lead: 'Alle lessen duren 1u30 in het water — reken ±2u in totaal (met verplaatsen en omkleden). Board en wetsuit inbegrepen. De lesuren hangen af van het getij, de oceaancondities en je niveau.', cards: CARDS, more: 'Bekijk alle lessen &amp; tarieven' },
      spots: { eyebrow: 'Waar we surfen', title: 'Twee van de mooiste spots van de Landes', lead: 'Een mobiele school tussen Seignosse, Hossegor en Capbreton — we kiezen de beste spot volgens jouw niveau en de condities van de dag.', hossegor: { alt: 'De surfstranden van Hossegor', h: 'Surfen in Hossegor', p: 'Bekende beach breaks, een surfstad en lessen voor elk niveau.' }, seignosse: { alt: 'Het strand Les Bourdaines in Seignosse', h: 'Surfen in Seignosse', p: 'Ons zomerkamp aan Les Bourdaines — zachte golven, perfect om te starten.' } },
      reviews: { eyebrow: 'Beoordelingen', title: 'Wat surfers zeggen', sub: '5,0 · Google beoordelingen', cta: 'Bekijk op Google' },
      coachT: { alt: 'Annelies, coach van Coco Surf School, op een golf', eyebrow: 'Jouw coach', title: 'Annelies, alias „Bo”', quote: '„Surfen is een van de mooiste ontdekkingen van mijn leven.”', p: 'Gediplomeerd surfinstructeur (ISA &amp; FR), sportlerares en altijd al sportief. Na tien jaar reizen en surfen streek Annelies neer in Seignosse om een rustige surfschool op mensenmaat te openen. Vooruitgang boeken in een toffe sfeer — good vibes verzekerd!', cta: 'Ontmoet Annelies' },
      sriT: { alt: 'De Sri Lankaanse familie aan de zuidkust', eyebrow: 'Surfkamp · Sri Lanka', title: 'Sri Lanka, met de familie', p: 'Breng de winter door aan de zuidkust, bij onze Sri Lankaanse familie, op 100 m van het strand van Midigama. Huisgemaakte keuken, jungletuin en zachte golven — het echte Sri Lanka.', cta: 'Ontdek het kamp' },
      cta: { h: 'Zin om met ons te surfen?', p: 'Kleine groepjes, alle niveaus, board &amp; wetsuit inbegrepen. Schrijf ons — we antwoorden je graag.', b1: 'Boek een les', b2: 'Schrijf ons op WhatsApp' },
    },
    lessons: {
      whoFor: WHO,
      title: 'Surflessen &amp; tarieven — Coco Surf School Hossegor &amp; Seignosse', desc: 'Surflessen in de Landes: deluxe groep (max 6) vanaf €44, groep vanaf €38, privé vanaf €130. Board &amp; wetsuit inbegrepen, 1u30.', h1: 'Surflessen', crumb: 'Lessen &amp; tarieven',
      eyebrow: 'De formules &amp; tarieven', h1html: 'Kies de les die bij jou <em>past</em>', lead: 'Alle lessen duren 1u30 in het water — reken ±2u in totaal (met verplaatsen en omkleden). Board en wetsuit inbegrepen. De lesuren hangen af van het getij, de oceaancondities en je niveau.', cta1: 'Boek een les', cta2: 'Schrijf ons op WhatsApp',
      cards: CARDS, note: '<strong>Goed om te weten —</strong> board en wetsuit zijn altijd inbegrepen. Duur: 1u30 per sessie — reken ±2u in totaal (met verplaatsen en omkleden).',
      rates: { eyebrow: 'Tarieven', title: 'Duidelijke prijzen, alles inbegrepen', lead: 'Board en wetsuit inbegrepen · ±2u per les (1u30 in het water) · „p.p.” = per persoon.', cards: [
        { featured: true, h: 'Deluxe groep', flag: 'Populairst', sub: 'Eén lesgever voor max 6 personen (min. 2).', lines: [['1 les', '€52 p.p.'], ['Kleine surftrip (3 lessen)', '€138 p.p.'], ['5-daagse stage (5 lessen)', '€220 p.p.'], ['Gezinskorting (3 inschrijvingen)', '€215 p.p.']], incl: '2 of 4 lessen ook mogelijk · Board &amp; wetsuit inbegrepen · ±2u (1u30 in het water)' },
        { h: 'Groep', sub: 'Grotere groepen — één lesgever voor max 8 (min. 3 om een les te starten).', lines: [['1 les', '€40 p.p.'], ['Kleine surftrip (3 lessen)', '€115 p.p.'], ['5-daagse stage (5 lessen)', '€180 p.p.']], incl: '2 of 4 lessen ook mogelijk · Board &amp; wetsuit inbegrepen · ±2u (1u30 in het water)' },
        { h: 'Privélessen', sub: 'Board &amp; wetsuit inbegrepen · ±2u totaal (~1u15 coaching in het water).', lines: [['1 persoon', '€130 <small>jul–aug: €180</small>'], ['2 personen', '€170 <small>jul–aug: €220</small>'], ['3 personen', '€240 <small>jul–aug: €260</small>'], ['4 personen', '€290'], ['5 tot 7 personen', '€310']], incl: 'Een privécoach helemaal voor jou' },
      ], extra: [{ h: 'Surf guiding', p: 'Ontdek andere stranden van Seignosse, Hossegor of Capbreton — reken op 5 à 6 uur (2 surfsessies). Tarieven op aanvraag.' }, { h: 'Reserveren &amp; betalen', p: 'Bij reservatie wordt een voorschot van 30% gevraagd. Betalen via bankoverschrijving of cash.' }] },
    },
    coach: {
      title: 'Jouw coach Annelies — Coco Surf School Hossegor', desc: 'Ontmoet Annelies („Bo”), gediplomeerd surfinstructeur (ISA &amp; FR) en oprichter van Coco Surf School in Hossegor/Seignosse.', h1: 'Jouw coach', crumb: 'Coach', imgAlt: 'Annelies, coach en oprichter van Coco Surf School, lachend portret', eyebrow: 'Jouw coach',
      quote: '„Surfen is zo’n heerlijke ontdekking; sport en coaching zijn een groot deel van mijn leven.”',
      body: ['Jouw surfcoach. Annelies is geboren en getogen in België; van jongs af aan houdt ze van sport en haalt een goed niveau in trampoline. Surfen ontdekt ze op haar 16de tijdens een familiereis in Soustons — en ze is meteen verslaafd!', 'Na haar Master Lichamelijke Opvoeding (KU Leuven) volgt ze haar droom en gaat surfen, wedstrijdsnowboarden en werken in het buitenland: Australië, Nieuw-Zeeland, VS, Indonesië, Sri Lanka, Fiji, Marokko… „Na mijn leven als competitrice was het zo logisch om sportlerares, surf- en snowboardinstructeur te worden.”', 'Na 10 jaar reizen miste ze de oceaan te veel en streek ze neer in Seignosse. „Ik ben dankbaar dat ik enkele jaren voor de surfclub van Hossegor heb kunnen werken; nu ben ik heel blij om jullie te verwelkomen in mijn eigen schooltje. Coco Surf School focust op kwaliteit en niet op kwantiteit. Daarom stellen we de deluxe formule voor: lessen in kleine groepjes van maximum 6 personen per leraar.”'],
      dipTitle: 'Diploma’s &amp; certificaten', diplomas: [['2000', 'Initiator Snowboard (VSSF)'], ['2003', 'Master Lichamelijke Opvoeding, KU Leuven'], ['2003', 'Lerarendiploma, KU Leuven'], ['2003', 'Trainer A fitness &amp; personal trainer, VTS'], ['2006', 'Level 2 Snowboard, ASI (US)'], ['2009', 'Level 1 ISA Surf Coach &amp; Lifeguard'], ['2013', 'Carte professionnelle Éducateur Sportif Surf (FR)'], ['2020', 'International Surf Judge, ISA'], ['2021', 'PSE1 Eerste hulp, Hossegor']], cta: 'Boek een les bij Annelies',
    },
    stay: {
      title: 'Waar overnachten — Verblijven bij Coco Surf School, Seignosse', desc: 'Adressen om te overnachten dicht bij Coco Surf School in Seignosse &amp; Hossegor: Maison Irene, Villa &amp; Maison de la Dune, Board &amp; Breakfast en campings.', h1: 'Waar overnachten', crumb: 'Verblijf',
      eyebrow: 'Waar overnachten', h1html: 'Verblijven vlak <em>bij</em> de school', lead: 'Enkele vertrouwde adressen om je koffers te droppen op een boogscheut van de oceaan.',
      cards: [
        { pin: 'Seignosse · Les Bourdaines', h: 'Maison Irene', p: '8 personen, 3 slaapkamers + slaapzetel, 2 badkamers, groot terras met jacuzzi. Op 100 m van het strand en de surfschool. Airbnb-advertentie beschikbaar.', href: 'mailto:tudela_sire@hotmail.com', link: 'Contacteer Irene' },
        { pin: 'Seignosse', h: 'Villa de la Dune', p: 'Ruime vakantievilla in Seignosse, op een boogscheut van de stranden en de surfschool.', href: 'https://villadeladune-seignosse.fr', link: 'villadeladune-seignosse.fr' },
        { pin: 'Seignosse', h: 'Maison de la Dune', p: 'Sfeervol vakantiehuis in Seignosse, dicht bij de spots en het centrum.', href: 'https://maisondeladune-seignosse.fr', link: 'maisondeladune-seignosse.fr' },
        { pin: 'Labenne Océan', h: 'Board &amp; Breakfast', p: 'Gastheer Anton verwelkomt je in zijn mooie huis met zwembad — volledig te huur voor tot 20 personen, of gastenkamers in surfcampstijl.', href: 'https://boardnbreakfast.com', link: 'boardnbreakfast.com' },
        { pin: 'Seignosse', h: 'Campings', p: 'Verschillende campings in de buurt, ideaal in de zomer: Natureo, Les Maritimes en Les Oyats.', href: 'https://seignosse-tourisme.com', link: 'Bekijk de campings' },
        { pin: 'Toeristische dienst Seignosse', h: 'Meer opties', p: 'Vind meer verblijven en tips via de toeristische dienst van Seignosse.', href: 'https://seignosse-tourisme.com', link: 'seignosse-tourisme.com' },
      ],
    },
    // Unused: no PAGES entry, so no page is emitted from this block. Kept as
    // translated copy in case the Sri Lanka trip comes back. The four images it
    // referenced were deleted; restore them before re-enabling.
    srilanka: {
      title: 'Surfkamp Sri Lanka — Midigama met Coco Surf School', desc: 'Ga mee met Coco Surf School naar de zuidkust van Sri Lanka. Familiehuis op 100 m van het strand van Midigama — Lazy Left &amp; Rams.', h1: 'Surfkamp Sri Lanka', crumb: 'Sri Lanka', bannerAlt: 'Zonsondergang aan de zuidkust van Sri Lanka', eyebrow: 'Surfkamp',
      h1: 'Sri Lanka, met de familie',
      body: ['Jouw familieverblijf aan de prachtige zuidkust van Sri Lanka! We brengen onze winters door bij Budhika, Manori en Passandi, die onze Sri Lankaanse familie werden. Sinds Budhika zijn been verloor bij een busongeval leeft het gezin volledig van de inkomsten van de guesthouse; wij helpen hen om de zaak uit te bouwen. Je kan er het hele jaar door verblijven!', 'Het huis ligt op 100 m van het strand van Midigama — „Lazy Left” en „Rams” zijn je thuisspots. Je beleeft het echte Sri Lanka: geniet van je huisgemaakte ontbijt in de jungletuin tussen eekhoorns, pauwen, apen en kokospalmen. Manori staat bekend om haar keuken — coconut rotti en egg hoppers bij het ontbijt, rijst &amp; curry ’s avonds. Ayurvedische massage op aanvraag.'],
      cta: 'Meer over het kamp', g1: 'Surfen op een golf in Midigama, Sri Lanka', g2: 'Budhika, Manori en Passandi, de Sri Lankaanse familie', g3: 'Een pauw op het dak van het huis in Sri Lanka',
    },
    rental: {
      title: 'Verhuur — surfplanken &amp; wetsuits | Coco Surf School', desc: 'Huur een surfplank of wetsuit bij Coco Surf School in Seignosse &amp; Hossegor — van 2 uur tot een week.', h1: 'Verhuur', crumb: 'Verhuur',
      eyebrow: 'Verhuur', h1html: 'Materiaal <em>huren</em>', lead: 'Huur je surfplank of wetsuit bij ons — van 2 uur tot een hele week. Ophalen ter plaatse.',
      board: 'Surf (enkel plank)', wetsuit: 'Wetsuit',
      cols1: ['Tarief', '2u', '½ dag', '1 dag', '2 dagen'], cols2: ['Tarief', '3 dagen', '4 dagen', '5 dagen', '6 dagen', '1 week'],
      rows1: { board: ['€15', '€20', '€30', '€50'], wetsuit: ['€10', '€10', '€15', '€25'] },
      rows2: { board: ['€70', '€80', '€90', '€100', '€110'], wetsuit: ['€35', '€45', '€55', '€65', '€70'] },
      note: '<strong>Goed om te weten —</strong> verhuur ter plaatse. Vraag ernaar bij je reservatie of via WhatsApp.', cta: 'Reserveer je materiaal',
    },
    contact: {
      title: 'Contact &amp; reservatie — Coco Surf School Hossegor &amp; Seignosse', desc: 'Boek je surfles bij Coco Surf School. Telefoon +33 6 47 45 42 65, e-mail cocobosurfschool@gmail.com. Voorschot van 30%.', h1: 'Contact', crumb: 'Contact',
      eyebrow: 'Contact', lead: 'De school verwelkomt je in Seignosse, Hossegor en Capbreton. Schrijf ons om je les te boeken of een vraag te stellen — we antwoorden je graag.',
      phone: 'Telefoon', where: 'Waar', deposit: 'Bij reservatie wordt een voorschot van 30% gevraagd. Betalen via bankoverschrijving of cash.', fName: 'Naam', fEmail: 'E-mail', fMsg: 'Bericht', fPlaceholder: 'Welke les interesseert je? Met hoeveel personen? Welke data?', send: 'Verzenden', fSending: 'Versturen…', fOk: 'Bedankt! We nemen snel contact met je op.', fErr: 'Er ging iets mis. Mail ons rechtstreeks op cocobosurfschool@gmail.com.', faqTitle: 'Veelgestelde vragen',
      fConsent: 'Ik ontvang graag af en toe nieuws van de surfschool (nieuwe data, aanbiedingen). Optioneel.',
      fPrivacy: 'Je naam, e-mailadres en bericht gebruiken we om je vraag te beantwoorden en bewaren we twee jaar. Meer uitleg:',
      faqMore: 'Bekijk alle veelgestelde vragen',
      h1: 'Kom surfen met Coco Surf School',
      faq: [
        { q: 'Waar gaan de surflessen door?', a: 'Coco Surf School is een mobiele school tussen Hossegor en Seignosse: de beste spot voor jouw niveau wordt gekozen op basis van de condities. In de zomer is de school gevestigd in Seignosse, Les Bourdaines.' },
        { q: 'Met hoeveel personen is een les?', a: 'Kwaliteit boven kwantiteit: maximum 6 personen per lesgever (8 op aanvraag), voor meer coaching en snellere progressie.' },
        { q: 'Is het materiaal inbegrepen?', a: 'Ja, board en wetsuit zijn inbegrepen in elke les. Elke les duurt 1u30.' },
        { q: 'Hoe reserveer en betaal ik?', a: 'Bij reservatie wordt een voorschot van 30% gevraagd. Betalen kan via bankoverschrijving of cash.' },
        { q: 'Moet ik al kunnen surfen?', a: 'Nee. Annelies verwelkomt zowel beginners als surfers die zich willen verbeteren.' },
      ],
    },
    hossegor: {
      title: 'Surflessen in Hossegor — Coco Surf School | Alle niveaus', desc: 'Surflessen in Hossegor met Coco Surf School. Kleine groepjes (max 6), board &amp; wetsuit inbegrepen, ISA-gediplomeerd coach.', h1: 'Surflessen in Hossegor', crumb: 'Surfen in Hossegor', ogImage: 'owner-hossegor-page.jpg',
      eyebrow: 'Landes · Frankrijk', h1html: 'Surflessen in <em>Hossegor</em>', lead: 'Kom surfen met ons in Hossegor! Leer surfen in een van de meest gerenommeerde surfsteden van Europa. Kleine groepjes van maximum 6 met de deluxe formule, board en wetsuit inbegrepen, met gediplomeerde coaches.', cta1: 'Boek een les', cta2: 'Bekijk tarieven', img: 'owner-hossegor-page.jpg', imgAlt: 'Surfers op een strand van Hossegor',
      body: '<p class="lead">Hossegor is het kloppende hart van het surfen in de Landes, een Europese referentie voor beach breaks. Coco Surf School is een mobiele school tussen Hossegor en Seignosse: we kiezen de beste spot volgens jouw niveau en de condities van de dag.</p><h2>Waarom leren surfen in Hossegor?</h2><ul class="ticks"><li>Atlantische beach breaks voor elk niveau, van zacht witwater om te starten tot pittigere pieken.</li><li>Een stad helemaal in het teken van surf, ideaal voor een verblijf met je voeten in het water.</li><li>Brede zandstranden op een boogscheut van de oceaan.</li></ul><h2>Lessen voor elk niveau</h2><p>Nog nooit gesurft, of zin om je te vervolmaken? Elke sessie past zich aan jou aan. De lessen duren 1u30, board en wetsuit inbegrepen, in groepjes van maximum 6 (8 op aanvraag).</p><h2>Goed om te weten</h2><p>De beste spot — Hossegor, Seignosse of Capbreton — wordt gekozen volgens het getij en de golfcondities. In de zomer is de school gevestigd in Seignosse, Les Bourdaines.</p>',
      aside: { h: 'Reserveren in Hossegor', p: 'Kleine groepjes · alle niveaus · materiaal inbegrepen.', b1: 'Boek een les', b2: 'WhatsApp' },
    },
    seignosse: {
      title: 'Surflessen in Seignosse — Coco Surf School | Les Bourdaines', desc: 'Surflessen in Seignosse (Les Bourdaines) met Coco Surf School. Zachte golven om te starten, kleine groepjes (max 6), materiaal inbegrepen.', h1: 'Surflessen in Seignosse', crumb: 'Surfen in Seignosse', ogImage: 'a29fce_571dd78100a24c038429f1bfaf22b936.jpg',
      eyebrow: 'Landes · Frankrijk', h1html: 'Surflessen in <em>Seignosse</em>', lead: 'Ons zomerkamp aan Les Bourdaines: leuke, zachte en zanderige beach breaks, perfect om te leren. Kleine groepjes van maximum 6, board en wetsuit inbegrepen.', cta1: 'Boek een les', cta2: 'Bekijk tarieven', img: 'a29fce_571dd78100a24c038429f1bfaf22b936.jpg', imgAlt: 'Het strand Les Bourdaines in Seignosse',
      body: '<p class="lead">Seignosse, net ten noorden van Hossegor, biedt enkele van de meest gastvrije stranden van de Landes. In de zomer is Coco Surf School gevestigd aan Les Bourdaines — een breed zandstrand waar het witwater ideaal is voor je eerste golven.</p><h2>Waarom leren surfen in Seignosse?</h2><ul class="ticks"><li>Zandige beach breaks aan Les Bourdaines, zacht voor beginners en gevorderden.</li><li>Een rustiger en natuurlijker kader dan de stadsstranden.</li><li>Het zomerkamp van de school: lessen makkelijk te organiseren.</li></ul><h2>Lessen voor elk niveau</h2><p>Van je eerste golven in het witwater tot je eerste take-offs op de groene golf, elke sessie past zich aan jou aan. De lessen duren 1u30, board en wetsuit inbegrepen, in kleine groepjes van maximum 6. In grotere groep kan natuurlijk ook.</p><h2>Goed om te weten</h2><p>Mobiele school tussen Seignosse, Hossegor en Capbreton: we kiezen de beste spot volgens jouw niveau en de condities van de dag.</p>',
      aside: { h: 'Reserveren in Seignosse', p: 'Kleine groepjes · alle niveaus · materiaal inbegrepen.', b1: 'Boek een les', b2: 'WhatsApp' },
    },
    team: {
      title: 'Surf teambuilding in de Landes — Coco Surf School', desc: 'Surf teambuilding in Hossegor &amp; Seignosse. Een uitje met collega’s: teamspirit, stress onladen en glimlachen gegarandeerd. Tarieven op aanvraag.', h1: 'Teambuilding', crumb: 'Teambuilding', ogImage: 'owner-team-new.jpg',
      eyebrow: 'Bedrijven · Landes', h1html: 'Surf <em>teambuilding</em>', lead: 'Ga surfen met je collega’s! Teamspirit, stress onladen, glimlachen en fun verzekerd — een sportieve dag in de oceaan in Seignosse, Hossegor of Capbreton.', cta1: 'Vraag een offerte', cta2: 'Bekijk tarieven', img: 'owner-team-new.jpg', imgAlt: 'Collega’s op weg naar de oceaan met hun planken',
      body: '<p class="lead">Zin in een andere teamactiviteit in de Landes? Neem je team mee om te surfen. Een gedeelde uitdaging in de oceaan is een van de mooiste manieren om te verbinden — en iedereen komt met een glimlach uit het water.</p><h2>Waarom surfen in team?</h2><ul class="ticks"><li><strong>Teamspirit</strong> — een eerste gedeelde ervaring waarbij je elkaar aanmoedigt.</li><li><strong>Stress onladen</strong> — niets zet je hoofd zo leeg als de oceaan en de buitenlucht.</li><li><strong>Voor iedereen toegankelijk</strong> — geen ervaring vereist, fun gegarandeerd.</li></ul><h2>Hoe het verloopt</h2><p>De sessies worden begeleid door Annelies, gediplomeerde coach, board en wetsuit inbegrepen. We kunnen grote groepen tot 32 personen tegelijk begeleiden. We passen het formaat aan jouw groep aan en kiezen het beste strand tussen Seignosse, Hossegor en Capbreton. Tarieven op aanvraag.</p>',
      aside: { h: 'Organiseer je dag', p: 'Laat ons de groepsgrootte en je data weten — offerte op maat.', b1: 'Vraag een offerte', b2: 'WhatsApp' },
    },
    learn: {
      title: 'Leren surfen — Beginnerslessen in Hossegor &amp; Seignosse', desc: 'Nog nooit gesurft? Leer surfen met Coco Surf School. Hoe je eerste les verloopt, wat inbegrepen is en hoe je vordert in kleine groepjes van 6.', h1: 'Leren surfen', crumb: 'Leren surfen', ogImage: 'a29fce_4b942950b2834ef2ad4e3191df3d547a.jpg',
      eyebrow: 'Voor beginners', h1html: 'Leren <em>surfen</em>', lead: 'Nog nooit gesurft? Geen zorgen. Dit is precies hoe je eerste les verloopt, wat inbegrepen is en hoe snel je vordert.', cta1: 'Boek je eerste les', cta2: 'Bekijk tarieven', img: 'a29fce_4b942950b2834ef2ad4e3191df3d547a.jpg', imgAlt: 'Leerlingen die leren surfen in het witwater',
      body: '<p class="lead">Surfen is een van de heerlijkste sensaties die er zijn — en je hebt geen ervaring nodig om te beginnen. Bij Coco Surf School leer je in een klein groepje van maximum 6, zodat de coach je vanaf je eerste golf begeleidt.</p><h2>Je eerste les, stap voor stap</h2><p>Een les duurt 1u30 in het water — reken ±2u in totaal. We starten op het strand met een opwarming en de basis — op de plank liggen, peddelen, rechtstaan. Daarna gaan we het witwater in (de golven die al gebroken zijn, dicht bij de kant), de veiligste en makkelijkste plek voor je eerste glijpartijen. De meeste beginners staan al recht tijdens de eerste lessen.</p><h2>Wat is inbegrepen</h2><ul class="ticks"><li>Board en wetsuit — altijd inbegrepen.</li><li>Een gediplomeerde coach, in een groepje van maximum 6 (8 op aanvraag).</li><li>Het strand dat het best geschikt is voor beginners, gekozen volgens de condities van de dag.</li></ul><h2>Wat je meebrengt</h2><p>Een zwempak onder de wetsuit, een handdoek, zonnecrème en water. Wij zorgen voor de rest.</p><h2>Hoe snel vorder je?</h2><p>Kleine groepjes = meer coaching en snellere progressie. Een <strong>kleine surftrip (3 lessen)</strong> of een <strong>5-daagse stage</strong> helpt je echt om door te breken.</p>',
      aside: { h: 'Je eerste les', p: 'Kleine groepjes · alle niveaus · materiaal inbegrepen · 1u30.', b1: 'Boek een les', b2: 'WhatsApp' },
    },
    faq: {
      title: 'Veelgestelde vragen over leren surfen — Coco Surf School', desc: 'Moet je kunnen zwemmen? Vanaf welke leeftijd? Hoeveel lessen heb je nodig? Annelies beantwoordt de vragen die beginners stellen voor hun eerste surfles.', h1: 'Veelgestelde vragen', crumb: 'Veelgestelde vragen',
      eyebrow: 'Je vraagt je af…', h1html: 'De vragen die <em>iedereen</em> stelt', lead: 'De antwoorden komen van Annelies zelf, zoals ze het aan de telefoon uitlegt. Staat jouw vraag er niet bij? Schrijf ons gerust.',
      cta1: 'Een les boeken', cta2: 'Tarieven bekijken',
      outro: 'Nog een vraag? Stuur ons een bericht, we antwoorden altijd.',
      faq: [
        { g: 'Voor je begint', q: 'Moet je kunnen zwemmen om surfles te volgen?', a: 'Als volwassene wel: je moet kunnen zwemmen. Voor heel kleine kinderen van 5 tot 9 jaar hoeft het niet — op die leeftijd blijven we in het schuim dicht bij de kant en gaan we sowieso niet diep.' },
        { g: 'Voor je begint', q: 'Vanaf welke leeftijd kunnen kinderen meedoen?', a: 'Meestal vanaf 6 jaar, maar het hangt echt af van het kind. Wetsuits zijn beschikbaar vanaf maat 6 jaar.' },
        { g: 'Voor je begint', q: 'Ben ik te oud om nog te leren surfen?', a: 'Je bent nooit te oud om te leren surfen. Veel van mijn leerlingen starten na hun 40 of 50 en hebben the time of their life. Niet twijfelen dus: met de juiste begeleiding hebben we ontzettend veel plezier. Het gaat er niet om de beste te zijn, het gaat om fun — zoals we zeggen: the best surfer is the one having the most fun. Surfers van 5 tot 120 jaar welkom.' },
        { g: 'Voor je begint', q: 'Hoe bereid ik me voor op mijn surflessen?', a: 'Hoe fitter je bent, hoe makkelijker het gaat. Je kan je voorbereiden door vooraf te trainen in een fitness met een personal coach, of gewoon regelmatig te gaan zwemmen voor je vertrekt.' },
        { g: 'Je les', q: 'Hoeveel lessen heb je nodig voor je recht staat op een golf?', a: 'We raden minimum 3 lessen aan om het staan in het schuim regelmatig te laten lukken, en een vijfdaagse stage als je het echt onder de knie wil krijgen — met op het einde van de stage eventueel je eerste ongebroken golf.' },
        { g: 'Je les', q: 'Wat moet ik meebrengen naar een les?', a: 'Je badpak of zwembroek, zonnecrème, water en je good vibes. De plank en het wetsuit krijg je van ons.' },
        { g: 'Je les', q: 'Wat als het weer slecht is of de zee te woelig?', a: 'Bij slecht weer gaan de lessen gewoon door: je wordt sowieso nat, en regen is niet erg. Bij te grote golven — rode vlag — worden de lessen verplaatst, of terugbetaald als verplaatsen niet lukt.' },
        { g: 'Waar en wanneer', q: 'Wat is de beste periode om te leren surfen in de Landes?', a: 'De zomermaanden zijn de warmste, met leuke kleine golven en warm water. Maar ook mei, juni en september zijn heel goed. In april en november kan er zeker gesurft worden, alleen is het water dan wat frisser en zijn we minder zeker qua temperaturen.' },
        { g: 'Waar en wanneer', q: 'Wanneer is de surfschool open?', a: 'We geven les van april tot en met november, elke dag van de week. De uren hangen af van het getij, de omstandigheden op zee en je niveau: die spreken we samen af bij je boeking.' },
        { g: 'Waar en wanneer', q: 'Waarom is Les Bourdaines in Seignosse zo goed voor beginners?', a: 'Les Bourdaines is een strand met een zachte zandbank en lange schuimgolven — net wat we nodig hebben om in alle veiligheid te leren surfen. Voor je eerste golven ga je niet dieper dan tot je heupen, en er zijn geen rotsen. Het is trouwens ook een uitstekend strand voor gevorderde surfers: voor elk wat wils.' },
        { g: 'Waar en wanneer', q: 'Wat is het verschil tussen Hossegor en Seignosse als je begint?', a: 'Seignosse heeft meer stranden, dus vaak heb je er meer plaats om te surfen. Hossegor is uitstekend op dagen dat de golven in Seignosse te groot zijn: daar is een strand waar de golven dan kleiner binnenkomen, en op die dagen geven we afspraak in Hossegor. Dat is het voordeel van een mobiele surfschool te zijn.' },
      ],
    },
    legal: {
      title: 'Wettelijke vermeldingen — Coco Surf School', desc: 'Wettelijke vermeldingen van coco-surfschool.com: uitgever, SIRET, hosting en gebruiksvoorwaarden.', h1: 'Wettelijke vermeldingen', crumb: 'Wettelijke vermeldingen',
      eyebrow: 'Juridische informatie', h1html: 'Wettelijke <em>vermeldingen</em>', lead: 'Wie deze site uitgeeft, en hoe je ons bereikt.',
      idTitle: 'Uitgever van de site',
      rowLabels: { publisher: 'Uitgever', status: 'Rechtsvorm', address: 'Adres', siret: 'SIRET', ape: 'APE / NAF-code', vat: 'Btw', registered: 'Inschrijving', director: 'Verantwoordelijke uitgever', phone: 'Telefoon', email: 'E-mail', host: 'Hosting' },
      statusText: 'Eenmanszaak — auto-entrepreneur, vrij beroep (Frankrijk)',
      apeText: 'Onderwijs in sport en vrijetijdsactiviteiten',
      vatText: 'Btw niet van toepassing, artikel 293 B van de Franse Code général des impôts',
      body: `<h2>Gereglementeerd beroep</h2>
<p>Surfles geven tegen betaling is in Frankrijk een gereglementeerd beroep. Annelies Debo werkt met een carte professionnelle d’éducateur sportif (surf) en heeft het PSE1-brevet, een master lichamelijke opvoeding en een ISA-kwalificatie als surfcoach. De details staan op de pagina <a href="{coach}">Coach</a>.</p>
<h2>Intellectuele eigendom</h2>
<p>Alle inhoud van deze site — teksten, foto’s, logo en grafische elementen — is eigendom van Coco Surf School, tenzij anders vermeld. Gehele of gedeeltelijke reproductie of hergebruik zonder voorafgaande schriftelijke toestemming is niet toegestaan.</p>
<h2>Persoonsgegevens</h2>
<p>Wat je ons via het contactformulier bezorgt, wordt verwerkt zoals beschreven in ons <a href="{privacy}">privacybeleid</a>.</p>
<h2>Klachten</h2>
<p>Loopt er iets mis? Schrijf ons eerst — we zoeken altijd naar een oplossing in der minne. Je bereikt ons per e-mail of telefoon via de pagina <a href="{contact}">Contact</a>.</p>
<h2>Bronnen</h2>
<p>Getijden: zelf berekend op basis van de metingen van de getijdenmeter van Boucau-Bayonne (<a href="https://doi.org/10.17183/REFMAR#RONIM">REFMAR</a> – Shom, Licence Ouverte 2.0). Weer en golfhoogte: Open-Meteo. Foto’s: Coco Surf School.</p>`,
      updated: 'Laatst bijgewerkt: 21 augustus 2026.',
    },
    privacy: {
      title: 'Privacybeleid — Coco Surf School', desc: 'Wat er met je bericht gebeurt: welke gegevens we bewaren, hoe lang, welke dienstverleners we gebruiken en welke rechten je hebt. Deze site plaatst geen cookies.', h1: 'Privacybeleid', crumb: 'Privacy',
      eyebrow: 'Je gegevens', h1html: '<em>Privacy</em>beleid', lead: 'Deze site plaatst geen cookies en volgt je niet. Hier staat, in gewone taal, wat er gebeurt met wat je ons schrijft.',
      body: `<h2>Wie is verantwoordelijk voor je gegevens?</h2>
<p>Annelies Debo, handelend onder de naam Coco Surf School, 47 E avenue de la Marquèze, 40510 Seignosse, Frankrijk. Vragen? <a href="mailto:cocobosurfschool@gmail.com">cocobosurfschool@gmail.com</a>. De volledige gegevens staan bij de <a href="{legal}">wettelijke vermeldingen</a>.</p>
<h2>Welke gegevens verzamelen we?</h2>
<p>Alleen wat je zelf in het contactformulier invult: je naam, je e-mailadres en je bericht. Meer niet. Er is op deze site geen account, geen profiel en geen advertentietracking.</p>
<h2>Waarom, en op welke grondslag?</h2>
<ul class="ticks">
<li><strong>Om je vraag te beantwoorden</strong> en je boeking voor te bereiden — grondslag: maatregelen die op jouw verzoek voorafgaan aan een overeenkomst (AVG art. 6.1.b).</li>
<li><strong>Om je af en toe nieuws van de surfschool te sturen</strong>, zoals nieuwe data of een aanbieding — alleen als je daarvoor het vakje hebt aangevinkt. Grondslag: jouw toestemming (AVG art. 6.1.a). Je kan die op elk moment intrekken door gewoon op een van onze mails te antwoorden.</li>
</ul>
<h2>Hoe lang bewaren we ze?</h2>
<p><strong>Twee jaar</strong> na ons laatste contact. Daarna worden je bericht en je gegevens gewist. Heb je je ingeschreven voor nieuws van de school, dan houden we je adres bij tot je je uitschrijft.</p>
<h2>Wie krijgt ze nog te zien?</h2>
<p>Twee technische dienstverleners, en niemand anders. Je gegevens worden niet verkocht, verhuurd of geruild.</p>
<ul class="ticks">
<li><strong>Resend</strong> bezorgt het bericht uit het formulier in onze mailbox. Die dienst is gevestigd in de Verenigde Staten; de doorgifte verloopt via de modelcontractbepalingen van de Europese Commissie.</li>
<li><strong>Cloudflare</strong> host de site en levert hem uit. Cloudflare verwerkt je IP-adres voor de beveiliging van de site en de bescherming tegen misbruik.</li>
</ul>
<h2>Het surf report op de homepage</h2>
<p>De homepage toont de condities van de dag aan Les Bourdaines. Die gegevens vraagt je browser rechtstreeks op bij <strong>Open-Meteo</strong>, waardoor je IP-adres naar die dienst gaat. Open-Meteo plaatst geen cookies en bouwt geen bezoekersprofiel op. De getijdenuren staan wel op onze eigen server klaar en vragen geen enkele externe oproep.</p>
<h2>Cookies</h2>
<p>Deze site plaatst <strong>geen enkele cookie</strong>, gebruikt geen lokale opslag en bevat geen bezoekersstatistieken, advertentiepixels of ingesloten inhoud van derden. Daarom krijg je hier ook geen cookiebanner te zien.</p>
<h2>Je rechten</h2>
<p>Je hebt recht op inzage, verbetering, wissing, beperking, bezwaar en overdraagbaarheid, en je mag je toestemming op elk moment intrekken. Schrijf ons op <a href="mailto:cocobosurfschool@gmail.com">cocobosurfschool@gmail.com</a>: we antwoorden binnen een maand.</p>
<p>Ben je niet tevreden met ons antwoord, dan kan je klacht indienen bij de Franse toezichthouder CNIL, 3 place de Fontenoy, TSA 80715, 75334 Paris Cedex 07 — <a href="https://www.cnil.fr" target="_blank" rel="noopener">cnil.fr</a> — of bij de toezichthouder van je eigen land.</p>`,
      updated: 'Laatst bijgewerkt: 21 augustus 2026.',
    },
    book: {
      title: 'Boek een surfles — Coco Surf School', desc: 'Boek je surfles online bij Coco Surf School: kies een sessie, je groepsgrootte en je formule.', h1: 'Boek een les', crumb: 'Boeken',
      eyebrow: 'Online boeken', h1html: 'Boek je <em>surfles</em>', lead: 'Kies hieronder een sessie en vul je gegevens in. Een voorschot van 30% is vereist om je boeking te bevestigen.',
      fSessionH: 'Kies een sessie', fParty: 'Aantal personen', fPack: 'Aantal lessen', fName: 'Volledige naam', fEmail: 'Email', fPhone: 'Telefoon', fLang: 'Voorkeurstaal',
      fConsent: 'Ik ontvang graag informatie over mijn lessen en aanbiedingen per email', fRemarks: 'Opmerkingen (optioneel)', fSubmit: 'Boek nu', fSending: 'Bezig met verzenden…',
      fOk: 'Bedankt! Je boeking is bevestigd.', fErr: 'Er ging iets mis. Probeer het opnieuw of neem rechtstreeks contact met ons op.', fEmpty: 'Momenteel geen sessies beschikbaar.',
      deposit: 'Een voorschot van 30% is vereist om je boeking te bevestigen. Betaling per overschrijving of contant.',
    },
  },
};
