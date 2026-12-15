import {C} from '@/app/components/Colors'

// Obsah všech sekcí pod úvodem v jednotné struktuře:
// {id, slot, stitek, a, b, lead, cta?, media?, interaktivni?, vychozi?, skupiny: [{nazev?, polozky: [{t, x, c?, stitek?}]}]}

const CS = {
  o: {
    stitek: 'O zahrádce', a: 'Přijďte,', b: 'přivoňte.',
    lead: 'Zahrádka je volně přístupná každý den. Vznikla, aby na Hanspaulce bylo malé místo, kde se můžete zastavit, přivonět si k bylinkám, něco se dozvědět a odnést si pár lístků domů.',
    skupiny: [
      {nazev: 'Proč zahrádka vznikla', polozky: [
        {c: C.orange, t: 'Komunitní pilot', x: 'Zahrádka je pilotní krok. Chceme zjistit, jestli má na Hanspaulce smysl rozvíjet podobné komunitní a zelené aktivity i dál.'},
        {c: C.green, t: 'Sousedské vztahy', x: 'Projekt má posílit sousedské vazby, propojit různé generace a ověřit zájem o větší komunitní zahradu.'},
        {c: C.teal, t: 'Edukace o bylinkách', x: 'Chceme ukázat, jak různé bylinky vypadají, jak rostou a jak je lze zapojit do každodenní kuchyně.'},
      ]},
      {nazev: 'Pět pravidel zahrádky', polozky: [
        {t: 'Přivoňte a ochutnejte', x: 'Přivoňte si k bylinkám a klidně jednu ochutnejte přímo ze zahrádky.'},
        {t: 'Utrhněte si', x: 'Utrhněte si pár lístků a vezměte je domů do kuchyně.'},
        {t: 'Trhejte šetrně', x: 'Trhejte jen pár lístků, ne celé rostliny. Nechte kořeny v zemi.'},
        {t: 'Buďte ohleduplní', x: 'Nechte i pro ostatní. Berte jen tolik, kolik opravdu využijete.'},
        {t: 'Zálivka pomůže', x: 'Pokud vidíte suchý truhlík, pomůže mu sklenka vody.'},
      ]},
    ],
  },
  mapa: {
    stitek: 'Kde nás najdete', a: 'Parčík za', b: 'Tescem.',
    lead: 'Zahrádku najdete v parčíku za Tescem na Hanspaulce. Je otevřená každý den a vstup je volný.',
    skupiny: [{polozky: [
      {t: 'Adresa', x: 'Parčík za Tescem na Hanspaulce, Praha 6 — Dejvice'},
      {t: 'GPS', x: '50°06′14.7″N, 14°22′18.2″E'},
      {t: 'Otevřeno', x: 'Každý den, bez vstupného.'},
    ]}],
    mapaTitulek: 'Mapa bylinkové zahrádky',
  },
  podpora: {
    stitek: 'Podpořte zahrádku', a: 'Pomozte nám', b: 'zahrádku udržovat.',
    lead: 'Pokud vám bylinková zahrádka dělá radost, můžete ji podpořit libovolnou částkou přes QR kód nebo převodem na účet.',
    skupiny: [{polozky: [
      {t: 'Úplně dobrovolně', x: 'Příspěvek pro používání zahrádky není potřeba, ale budeme za něj moc rádi. Pomůže nám ji udržovat opečovanou a doplněnou.'},
      {t: 'Na co příspěvek půjde', x: 'Primárně a čistě na materiální chod zahrádky: zeminu, sazenice, drobné nářadí, věci k zalévání, opravy truhlíků a doplňování během sezóny.'},
    ]}],
    ucetStitek: 'Číslo účtu', qrAlt: 'QR platba na podporu bylinkové zahrádky', qrStitek: 'Naskenujte v bankovní aplikaci',
  },
  zapojte: {
    stitek: 'Zapojte se', a: 'Chcete', b: 'pomoct?',
    lead: 'Zahrádka žije díky lidem, kteří se o ni starají. Napište nám, rádi se ozveme.',
    skupiny: [{polozky: [
      {t: 'Pomozte se zahrádkou', x: 'Napište nám, pokud se chcete zapojit do péče o zahrádku.'},
      {t: 'Pošlete recept', x: 'Máte recept s bylinkou z naší zahrádky? Rádi ho přidáme do kuchařky.'},
      {t: 'Navrhněte, co dál', x: 'Dejte nám vědět, co byste v zahrádce chtěli příště.'},
    ]}],
  },
  akce: {
    stitek: 'Akce', b: 'v rámci projektu.',
    pocet: (n) => `${n} ${n < 5 ? 'akce' : 'akcí'}`,
    probehla: 'Proběhlo', chysta: 'Nadcházející',
  },
  zakulisi: {
    stitek: 'Zákulisí zahrádky', a: 'Co je uvnitř', b: 'truhlíku.',
    lead: 'Truhlíky jsme postavili sami a vrstvu po vrstvě je naplnili tak, aby se bylinkám dařilo bez plastu a umělých hnojiv.',
    rezTitulek: 'Řez truhlíkem s vrstvami',
    skupiny: [
      {nazev: 'Vrstvy truhlíku shora dolů', polozky: [
        {c: C.green, t: 'Vlněná mulčovací deka', x: 'Místo plastové fólie kryje povrch vlněná deka. Plast by se časem dostával do půdy. Vlna drží vlhkost, potlačuje plevel a v půdě se rozloží.'},
        {c: C.teal, t: 'Zemina z Jeny', x: 'Organický mix z kompostárny Jena, bohatý na živiny. Bylinky v něm rostou bez umělých hnojiv.'},
        {c: C.yellow, t: 'Zavlažovací nádoby Olla', x: 'V záhonech je zakopaných 8 keramických nádob Olla (5 l). Voda jimi pomalu prosakuje přímo ke kořenům, úsporně a přesně tam, kde je třeba.'},
        {c: C.green, t: 'Spodní vrstva od sousedů', x: 'Spodní třetinu každého truhlíku tvoří listí, tráva a štěpka od sousedů z Hanspaulky. Postupně kompostuje, uvolňuje živiny a drží vodu.'},
        {c: C.teal, t: 'Nopová fólie', x: 'Vnitřní stěny jsou po celém obvodu vyložené nopovou fólií. Odděluje zeminu od dřeva, chrání truhlík před vlhkostí a prodlužuje mu život.'},
        {c: C.orange, t: 'Smrkové truhlíky', x: 'Truhlíky jsme vyrobili sami ze smrkového dřeva. Povrch jsme opálili a natřeli, takže dřevo lépe odolává vlhkosti.'},
      ]},
      {nazev: 'Odkud bylinky máme', polozky: [
        {t: 'Zahradnictví Spomyšl', x: 'Rodinné zahradnictví s bohatou nabídkou bylinkových sazenic pěstovaných s péčí.'},
        {t: 'Zahradnictví Chládek', x: 'Osvědčený dodavatel kvalitních bylin, se kterým spolupracujeme opakovaně a rádi.'},
        {t: 'Výzkumné skleníky ČZU', x: 'Vzácnější a méně běžné druhy z výzkumných sbírek České zemědělské univerzity.'},
      ]},
    ],
  },
  formular: {
    jmeno: 'Vaše jméno', jmenoPh: 'Jan Novák', email: 'Váš e-mail', emailPh: 'vas@email.cz', zprava: 'Zpráva', zpravaPh: 'Napište nám…',
    odeslat: 'Odeslat zprávu', odesilam: 'Odesílám…', chyba: 'Odeslání se nezdařilo. Napište nám přímo na',
    predmet: (n) => `Bylinkové zahrady – zpráva od ${n}`, diky: 'Díky, ozveme se!', dikyText: 'Vaši zprávu jsme obdrželi.',
  },
  eu: {
    pre: 'Projekt realizuje', org: 'Czech Horizons z. s.', mid: 'za podpory', prog: 'Evropského sboru solidarity',
    disclaimer: 'Tento projekt byl podpořen z programu Evropský sbor solidarity Evropské unie. Vyjádřené názory jsou výlučně názory autorů a Evropská unie za ně nenese žádnou odpovědnost.',
  },
  datum: 'cs-CZ',
}

const EN = {
  o: {
    stitek: 'About the garden', a: 'Come,', b: 'smell the herbs.',
    lead: 'The garden is open every day. We created it to give Hanspaulka a little place where you can stop, smell the herbs, learn something new and take a few leaves home.',
    skupiny: [
      {nazev: 'Why the garden exists', polozky: [
        {c: C.orange, t: 'Community pilot', x: 'The garden is a pilot step. We want to find out whether it makes sense to develop similar community and green activities in Hanspaulka.'},
        {c: C.green, t: 'Neighbourhood ties', x: 'The project aims to strengthen local connections, bring different generations together, and test interest in a larger community garden.'},
        {c: C.teal, t: 'Herb education', x: 'We want to show how various herbs look, how they grow, and how they can be used in everyday cooking.'},
      ]},
      {nazev: 'Five garden rules', polozky: [
        {t: 'Smell and taste', x: 'Lean in and take a sniff, then taste a leaf straight from the planter.'},
        {t: 'Pick some', x: 'Take a few leaves home for your kitchen.'},
        {t: 'Pick gently', x: 'Take just a few leaves, not whole plants. Always leave the roots in the soil.'},
        {t: 'Be considerate', x: 'Leave some for others. Take only as much as you will actually use.'},
        {t: 'Water helps', x: 'If you see a dry planter, a glass of water will do it good.'},
      ]},
    ],
  },
  mapa: {
    stitek: 'Find us', a: 'The park behind', b: 'Tesco.',
    lead: 'You\'ll find the garden in the small park behind Tesco in Hanspaulka. It is open every day and free to visit.',
    skupiny: [{polozky: [
      {t: 'Address', x: 'The park behind Tesco, Hanspaulka, Prague 6 — Dejvice'},
      {t: 'GPS', x: '50°06′14.7″N, 14°22′18.2″E'},
      {t: 'Open', x: 'Every day, free of charge.'},
    ]}],
    mapaTitulek: 'Map of the herb garden',
  },
  podpora: {
    stitek: 'Support the garden', a: 'Help us keep', b: 'the garden growing.',
    lead: 'If the herb garden makes you happy, you can support it with any amount by QR payment or bank transfer.',
    skupiny: [{polozky: [
      {t: 'Fully voluntary', x: 'A contribution is not required for using the garden, but we will be very grateful for it. It helps us keep the garden cared for and replenished.'},
      {t: 'What it is used for', x: 'The money goes directly into the material upkeep of the garden: soil, seedlings, small tools, watering supplies, planter repairs and seasonal replenishment.'},
    ]}],
    ucetStitek: 'Bank account', qrAlt: 'QR payment for supporting the herb garden', qrStitek: 'Scan in your banking app',
  },
  zapojte: {
    stitek: 'Get involved', a: 'Want to', b: 'help?',
    lead: 'The garden lives thanks to the people who care for it. Write to us, we\'ll be glad to hear from you.',
    skupiny: [{polozky: [
      {t: 'Help with the garden', x: 'Write to us if you would like to help look after the garden.'},
      {t: 'Send a recipe', x: 'Have a recipe with a herb from our garden? We\'ll gladly add it to the cookbook.'},
      {t: 'Suggest what\'s next', x: 'Let us know what you would like to see in the garden next.'},
    ]}],
  },
  akce: {
    stitek: 'Events', b: 'within the project.',
    pocet: (n) => `${n} event${n === 1 ? '' : 's'}`,
    probehla: 'Past', chysta: 'Upcoming',
  },
  zakulisi: {
    stitek: 'Behind the scenes', a: 'What\'s inside', b: 'a planter.',
    lead: 'We built the planters ourselves and filled them layer by layer so the herbs thrive without plastic or artificial fertilisers.',
    rezTitulek: 'Cross-section of a planter with its layers',
    skupiny: [
      {nazev: 'Planter layers from top to bottom', polozky: [
        {c: C.green, t: 'Wool mulch blanket', x: 'Instead of plastic film, the surface is covered with a wool blanket. Plastic would slowly leach into the soil. Wool retains moisture, suppresses weeds and is biodegradable.'},
        {c: C.teal, t: 'Soil from Jena', x: 'An organic, nutrient-rich mix from the Jena compost facility. The herbs grow in it without artificial fertilisers.'},
        {c: C.yellow, t: 'Olla irrigation pots', x: 'Eight ceramic Olla pots (5 l each) are buried in the beds. Water seeps slowly through their walls straight to the roots, efficiently and exactly where needed.'},
        {c: C.green, t: 'Base layer from neighbours', x: 'The bottom third of each planter is leaves, grass and wood chips from Hanspaulka neighbours. It slowly composts, releases nutrients and holds water.'},
        {c: C.teal, t: 'Dimpled membrane', x: 'The inside walls are lined all round with a dimpled membrane. It separates the soil from the wood, protects the planter from moisture and extends its life.'},
        {c: C.orange, t: 'Spruce planters', x: 'We built the planters ourselves from spruce wood, then charred and painted the surface so it resists moisture better.'},
      ]},
      {nazev: 'Where the herbs come from', polozky: [
        {t: 'Spomyšl Nursery', x: 'A family nursery with a wide selection of herb seedlings grown with care.'},
        {t: 'Chládek Nursery', x: 'A trusted supplier of quality herbs that we gladly work with again and again.'},
        {t: 'ČZU Research Greenhouses', x: 'Rarer and less common species from the research collections of the Czech University of Life Sciences.'},
      ]},
    ],
  },
  formular: {
    jmeno: 'Your name', jmenoPh: 'Jane Smith', email: 'Your e-mail', emailPh: 'your@email.com', zprava: 'Message', zpravaPh: 'Write to us…',
    odeslat: 'Send message', odesilam: 'Sending…', chyba: 'Failed to send. Write to us directly at',
    predmet: (n) => `Herb Garden – message from ${n}`, diky: 'Thanks, we\'ll be in touch!', dikyText: 'We received your message.',
  },
  eu: {
    pre: 'This project is being implemented by', org: 'Czech Horizons z. s.', mid: 'with support from the', prog: 'European Solidarity Corps',
    disclaimer: 'This project is supported by the European Solidarity Corps programme of the European Union. The views expressed are solely those of the authors and the European Union bears no responsibility for them.',
  },
  datum: 'en-GB',
}

export function textyStranky(isEN) {
  return isEN ? EN : CS
}

/** Sestaví sekce pod úvodem v pořadí stránky, s automatickým číslováním. */
export function sekceStranky(isEN, akce = []) {
  const T = textyStranky(isEN)
  const sekce = [
    {id: 'o', slot: 'o', ...T.o, media: 'kresba'},
    {id: 'mapa', slot: 'mapa', ...T.mapa, media: 'mapa', cta: [
      {href: 'https://www.google.com/maps?q=50.104083,14.371722', text: 'Google Maps ↗'},
      {href: 'https://mapy.cz/zakladni?x=14.371722&y=50.104083&z=17', text: 'Mapy.cz ↗'},
    ]},
    {id: 'podpora', slot: 'podpora', ...T.podpora, media: 'qr'},
    {id: 'zapojte', slot: 'zapojte', ...T.zapojte, media: 'formular'},
  ]
  if (akce.length) {
    const ted = new Date()
    sekce.push({
      id: 'akce', slot: 'akce', stitek: T.akce.stitek, a: T.akce.pocet(akce.length), b: T.akce.b,
      skupiny: [{polozky: akce.map((a) => {
        const d = a.datum ? new Date(a.datum) : null
        const datum = d ? d.toLocaleDateString(T.datum, {day: 'numeric', month: 'long', year: 'numeric'}) : ''
        return {t: a.nazev, x: [datum, a.misto].filter(Boolean).join(' · '), stitek: d && d < ted ? T.akce.probehla : T.akce.chysta, klic: a._id}
      })}],
    })
  }
  sekce.push({id: 'zakulisi', slot: 'zakulisi', ...T.zakulisi, media: 'rez', interaktivni: true, vychozi: 2})
  return sekce.map((s, i) => ({...s, cislo: String(i + 1).padStart(3, '0')}))
}
