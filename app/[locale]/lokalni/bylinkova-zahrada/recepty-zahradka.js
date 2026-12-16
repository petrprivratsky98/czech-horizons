// Recepty a návody k bylinkám ze zahrádky (jen česky).
//
// Každá sada patří k jedné bylince nebo skupině bylin:
//   jakTrhat, vZime  – rady ke sklizni
//   upozorneni       – volitelné, zobrazí se zvýrazněně nad receptem
//   recepty          – { druh, nazev, cas, porce, kolik, suroviny, postup, tip? }
// Bylinka může mít víc sad (např. vlastní recept odrůdy + recepty druhu), viz `recepty` v BYLINKY.
//
// Léčivé použití je lidové a ne náhrada lékaře. Upozornění vychází z monografií EMA
// a z rad lékárníků; před zveřejněním změn je dobré je nechat zkontrolovat.

import { RECEPTY_EN } from './recepty-zahradka-en';

const r = (druh, nazev, cas, porce, kolik, suroviny, postup, tip) => ({
  druh,
  nazev,
  cas,
  porce,
  kolik,
  suroviny,
  postup,
  ...(tip ? { tip } : {}),
});

const JIDLO = 'K jídlu';
const PITI = 'K pití';
const ZASOBA = 'Do zásoby';
const LEKARNA = 'Do lékárničky';
const DOMOV = 'Do domácnosti';
const ZAHRADA = 'Na zahradu';

// Druh receptu v angličtině (na přepínači receptů).
const DRUH_EN = {
  [JIDLO]: 'To eat',
  [PITI]: 'To drink',
  [ZASOBA]: 'To keep',
  [LEKARNA]: 'First aid',
  [DOMOV]: 'Around the house',
  [ZAHRADA]: 'For the garden',
};

// Krátký popisek dole na sáčku podle druhu prvního receptu.
const POUZITI_EN = {
  [JIDLO]: 'to eat',
  [PITI]: 'to drink',
  [ZASOBA]: 'to keep',
  [LEKARNA]: 'first aid',
  [DOMOV]: 'for the home',
  [ZAHRADA]: 'for the garden',
};

const POUZITI = {
  [JIDLO]: 'do jídla',
  [PITI]: 'k pití',
  [ZASOBA]: 'do zásoby',
  [LEKARNA]: 'do lékárničky',
  [DOMOV]: 'do domácnosti',
  [ZAHRADA]: 'na zahradu',
};

export const RECEPTY = {
  // ───────────── Truhlík 1: Voňavé středomoří ─────────────

  honey: {
    jakTrhat: 'Utrhněte mladé lístky a červené kvítky.',
    vZime: 'Mráz nevydrží, na zimu ji schováváme dovnitř.',
    recepty: [
      r(JIDLO, 'Meloun se šalvějí a limetkou', '10 minut', '4 porce', '8 lístků',
        ['1/4 vodního melounu', '8 lístků šalvěje honey melon', '1 limetka', 'špetka soli'],
        ['Meloun nakrájejte na kostky.', 'Lístky natrhejte nadrobno a posypte jimi meloun.', 'Zakápněte limetkovou šťávou a lehce osolte.'],
        'Sůl zvýrazní sladkost melounu i vůni šalvěje.'),
      r(PITI, 'Ochucená voda s melounovou šalvějí', '5 minut + 1 hodina v lednici', '1 litr', '6 lístků',
        ['6 lístků šalvěje honey melon', '1/2 okurky', '1 l studené vody', 'led'],
        ['Okurku nakrájejte na tenká kolečka.', 'Lístky promněte v dlani a dejte s okurkou do džbánu.', 'Zalijte vodou a nechte hodinu v lednici.']),
      r(JIDLO, 'Jogurt s ovocem a červenými kvítky', '5 minut', '2 porce', 'hrst kvítků a 4 lístky',
        ['300 g bílého jogurtu', 'hrst bobulí nebo nakrájené broskve', '1 lžíce medu', 'hrst kvítků šalvěje honey melon', '4 lístky'],
        ['Jogurt rozdělte do misek a přidejte ovoce.', 'Lístky nasekejte a vmíchejte do medu.', 'Pokapejte medem a ozdobte kvítky.'],
        'Kvítky kvetou až na podzim a jsou sladké jako nektar.'),
    ],
  },

  salvej: {
    jakTrhat: 'Berte jednotlivé větší listy zespodu, vršky nechte růst.',
    vZime: 'Sušená je výraznější, stačí třetina.',
    upozorneni:
      'Šalvěj obsahuje thujon. Čaj pijte jen pár dní za sebou, ne dlouhodobě. V těhotenství a při kojení ho nepijte (šalvěj tlumí tvorbu mléka).',
    recepty: [
      r(JIDLO, 'Těstoviny se šalvějovým máslem', '15 minut', '2 porce', '12 lístků',
        ['200 g těstovin', '50 g másla', '12 lístků šalvěje', 'parmazán nebo jiný tvrdý sýr', 'sůl, pepř'],
        ['Těstoviny uvařte ve slané vodě.', 'Máslo rozpusťte a smažte na něm lístky, dokud nezkřupavějí a máslo nezoříškuje.', 'Těstoviny promíchejte s máslem, přidejte trochu vody z vaření a posypte sýrem.']),
      r(JIDLO, 'Křupavé šalvějové lístky', '10 minut', 'miska k pivu nebo na polévku', '20 lístků',
        ['20 velkých lístků šalvěje', '3 lžíce hladké mouky', '4 lžíce perlivé vody', 'olej na smažení', 'sůl'],
        ['Z mouky a perlivé vody udělejte řídké těstíčko.', 'Lístky v něm obalte a smažte po dávkách do zlatova.', 'Nechte okapat na papíře a osolte.']),
      r(PITI, 'Šalvějový čaj s medem', '10 minut', '1 hrnek', '4 lístky',
        ['4 lístky šalvěje', '250 ml vody', '1 lžička medu', 'plátek citronu'],
        ['Lístky zalijte horkou vodou a přikryjte.', 'Po 7 minutách sceďte.', 'Až čaj trochu vychladne, přidejte med a citron.']),
      r(LEKARNA, 'Šalvějové kloktadlo na bolavé hrdlo', '15 minut', '2 kloktání', '6 lístků',
        ['6 lístků šalvěje (nebo 1 lžička sušené)', '250 ml vody', 'špetka soli'],
        ['Lístky zalijte vroucí vodou a nechte 10 minut přikryté.', 'Sceďte, přidejte sůl a nechte vychladnout na vlažno.', 'Kloktejte 2–3× denně. Kloktadlo nepolykejte.'],
        'Když bolest hrdla trvá přes 3 dny nebo máte horečku, zajděte k lékaři.'),
    ],
  },

  tymian: {
    jakTrhat: 'Stříhejte tenké zelené konce, asi 5 cm dlouhé.',
    vZime: 'Ze sušeného stačí půl lžičky místo 3 snítek.',
    recepty: [
      r(JIDLO, 'Pečená zelenina s tymiánem', '45 minut', '4 porce', '6 snítek',
        ['1 kg kořenové zeleniny (mrkev, petržel, červená řepa)', '1 cibule', '6 snítek tymiánu', '3 lžíce olivového oleje', 'sůl, pepř'],
        ['Troubu rozehřejte na 200 °C.', 'Zeleninu nakrájejte na stejně velké kousky a promíchejte s olejem, solí a tymiánem.', 'Pečte 35–40 minut, v půlce otočte.']),
      r(JIDLO, 'Houby na másle s tymiánem', '15 minut', '2 porce', '4 snítky',
        ['400 g žampionů nebo hlívy', '30 g másla', '1 stroužek česneku', '4 snítky tymiánu', 'sůl'],
        ['Houby nakrájejte a opečte na rozpálené pánvi nasucho.', 'Až zhnědnou, přidejte máslo, česnek a tymián.', 'Osolte a podávejte s chlebem nebo k vejcím.']),
      r(PITI, 'Tymiánový čaj s medem na kašel', '10 minut', '1 hrnek', '3 snítky',
        ['3 snítky tymiánu (nebo 1 lžička sušeného)', '250 ml vody', '1 lžička medu'],
        ['Tymián zalijte vroucí vodou a přikryjte.', 'Po 10 minutách sceďte.', 'Osladte medem, až čaj trochu vychladne.'],
        'Tymián je tradiční pomocník při kašli z nachlazení. Pijte ho 2–3× denně, nejvýš týden.'),
      r(ZASOBA, 'Citronová sůl s tymiánem', '10 minut + 2 dny sušení', '1 sklenička', '10 snítek',
        ['100 g hrubé soli', 'listy z 10 snítek tymiánu', 'kůra z 1 citronu'],
        ['Listy otrhejte ze stonků.', 'Rozmixujte je se solí a citronovou kůrou.', 'Rozprostřete na talíř, nechte 2 dny proschnout a nasypte do skleničky.']),
    ],
  },

  rozmaryn: {
    jakTrhat: 'Ustřihněte mladou zelenou špičku, do dřeva nestříhejte.',
    vZime: 'Sušený funguje skvěle, dejte ho polovinu.',
    recepty: [
      r(JIDLO, 'Pečené brambory s rozmarýnem', '45 minut', '4 porce', '3 větvičky',
        ['1 kg brambor', '3 větvičky rozmarýnu', '4 stroužky česneku ve slupce', '3 lžíce oleje', 'hrubá sůl'],
        ['Troubu rozehřejte na 220 °C.', 'Brambory nakrájejte na měsíčky a promíchejte s olejem, solí, česnekem a jehličkami.', 'Pečte 35 minut dozlatova.']),
      r(ZASOBA, 'Rozmarýnová sůl', '10 minut + 2 dny sušení', '1 sklenička', '4 větvičky',
        ['100 g hrubé soli', 'jehličky ze 4 větviček rozmarýnu', 'kůra z 1/2 citronu'],
        ['Jehličky rozmixujte se solí a kůrou na zelený písek.', 'Nechte 2 dny proschnout na talíři.', 'Přesypte do skleničky. Hodí se na brambory, maso i focacciu.']),
      r(JIDLO, 'Focaccia s rozmarýnem', '30 minut + 2 hodiny kynutí', '1 plech', '2 větvičky',
        ['500 g hladké mouky', '7 g sušeného droždí', '400 ml vlažné vody', '6 lžic olivového oleje', '2 lžičky soli', '2 větvičky rozmarýnu', 'hrubá sůl na posyp'],
        ['Mouku, droždí, sůl a vodu promíchejte na řídké těsto a nechte 1,5 hodiny kynout.', 'Plech vymažte olejem, těsto na něj vyklopte a prsty roztáhněte.', 'Udělejte do něj důlky, zalijte olejem, posypte jehličkami a solí.', 'Pečte 20–25 minut na 230 °C.']),
      r(PITI, 'Rozmarýnová limonáda', '10 minut + 30 minut louhování', '1 litr', '1 větvička',
        ['1 větvička rozmarýnu', '2 citrony', '3 lžíce cukru nebo medu', '1 l vody'],
        ['Rozmarýn s cukrem zalijte 200 ml horké vody a nechte 30 minut louhovat.', 'Sceďte a přidejte citronovou šťávu.', 'Dolijte studenou vodou a podávejte s ledem.']),
    ],
  },

  santolina: {
    jakTrhat: 'Ustřihněte větvičky se žlutými květy, až plně rozkvetou.',
    vZime: 'Usušené větvičky drží barvu i vůni celou zimu.',
    upozorneni:
      'Santolína se nejí ani nepije. Citlivým lidem může podráždit kůži, při stříhání si klidně vezměte rukavice.',
    recepty: [
      r(DOMOV, 'Sáček proti molům do skříně', '10 minut + týden sušení', '2 sáčky', '6 větviček',
        ['6 větviček santolíny', 'hrst sušené levandule (nemusí být)', '2 plátěné sáčky nebo staré ponožky'],
        ['Větvičky svažte a nechte týden uschnout ve stínu hlavou dolů.', 'Rozdrobte je, smíchejte s levandulí a nasypte do sáčků.', 'Zavažte a dejte mezi svetry. Vůni obnovíte promnutím sáčku.'],
        'Santolínu se u nás říká i „bavlníková levandule“. Moli její kořenitou vůni nesnášejí.'),
      r(DOMOV, 'Suchá kytice se stříbrnými větvičkami', '15 minut + 2 týdny sušení', '1 kytice', '10 větviček',
        ['10 větviček santolíny s květy', 'provázek', 'další suché květiny podle chuti'],
        ['Větvičky svažte po pěti do malých svazků.', 'Zavěste je hlavou dolů na suché a stinné místo.', 'Po dvou týdnech je spojte do kytice. Žluté knoflíčky zůstanou barevné.']),
    ],
  },

  netresk: {
    jakTrhat: 'Odlomte jeden vnější dužnatý lístek, růžici nechte celou.',
    vZime: 'Roste i pod sněhem. Lístek odlomte, kdykoli ho potřebujete.',
    upozorneni:
      'Netřesk je lidový pomocník jen na drobnosti. Na větší popáleniny, otevřené rány, kousnutí klíštětem nebo když okolí rány zčervená a otéká, patří lékař.',
    recepty: [
      r(LEKARNA, 'Lístek na štípnutí od hmyzu', '2 minuty', '1 použití', '1 lístek',
        ['1 lístek netřesku'],
        ['Lístek opláchněte a podélně rozřízněte.', 'Přiložte vlhkou stranou na štípnutí a chvíli držte.', 'Opakujte několikrát denně, dokud svědění nepoleví.'],
        'Funguje podobně jako aloe. Šťáva příjemně chladí.'),
      r(LEKARNA, 'Chladivý obklad po kopřivách a slunci', '5 minut', '1 obklad', '3 lístky',
        ['3 lístky netřesku', 'čistý kapesník nebo gáza'],
        ['Lístky rozmačkejte vidličkou na kašičku.', 'Naneste na podrážděnou kůži a přikryjte kapesníkem.', 'Po 15 minutách smyjte vlažnou vodou.']),
    ],
  },

  yzop: {
    jakTrhat: 'Ustřihněte mladou špičku, klidně i s modrým květem.',
    vZime: 'Keřík přezimuje venku, mladé špičky sklízejte až na jaře.',
    upozorneni:
      'Yzop obsahuje látky, které ve velkém množství dráždí nervy. Čaj nepijte v těhotenství, při kojení, s epilepsií a nedávejte ho dětem. V jídle jako koření je v pořádku.',
    recepty: [
      r(JIDLO, 'Pečená mrkev s yzopem', '35 minut', '4 porce', '2 špičky',
        ['600 g mrkve', '2 lžíce oleje', '1 lžíce medu', '2 špičky yzopu', 'sůl'],
        ['Mrkev podélně rozpulte a promíchejte s olejem a solí.', 'Pečte 25 minut na 200 °C.', 'Pokapejte medem, posypte nasekaným yzopem a dopečte 5 minut.']),
      r(JIDLO, 'Fazolový salát s yzopem', '10 minut', '2 porce', '1 špička',
        ['1 plechovka bílých fazolí', '1 červená cibule', '1 špička yzopu', '2 lžíce olivového oleje', '1 lžíce octa', 'sůl, pepř'],
        ['Fazole sceďte a propláchněte.', 'Cibuli nakrájejte na tenké půlměsíčky.', 'Vše promíchejte s olejem, octem a nasekaným yzopem.'],
        'Yzop chutná trochu po mátě a trochu po šalvěji. Stačí opravdu málo.'),
      r(PITI, 'Yzopový čaj s medem', '10 minut', '1 hrnek', '1 špička',
        ['1 špička yzopu (nebo 1/2 lžičky sušeného)', '250 ml vody', 'med'],
        ['Yzop zalijte horkou vodou.', 'Po 5 minutách sceďte.', 'Osladte medem. Pijte nejvýš 2 hrnky denně pár dní za sebou.']),
    ],
  },

  levandule: {
    jakTrhat: 'Stříhejte květy na stonku, pár klasů vždy nechte včelám.',
    vZime: 'Sušené květy jsou silnější, dejte jich polovinu.',
    recepty: [
      r(ZASOBA, 'Levandulový cukr', '5 minut + týden odležení', '1 sklenička', '4 klasy',
        ['1 lžíce květů levandule', '200 g cukru'],
        ['Z klasů sdrhněte květy a nechte je den proschnout.', 'Smíchejte s cukrem a zavřete do skleničky.', 'Po týdnu prosijte. Hodí se na sušenky i do čaje.']),
      r(JIDLO, 'Levandulové sušenky', '20 minut + 30 minut chlazení', '30 kusů', '2 klasy',
        ['200 g hladké mouky', '130 g másla', '70 g cukru', '1 žloutek', '1 lžička květů levandule'],
        ['Květy rozetřete s cukrem v hmoždíři.', 'Vypracujte těsto se všemi surovinami, zabalte a dejte na půl hodiny chladit.', 'Vyválejte, vykrajujte a pečte 10–12 minut na 180 °C.']),
      r(PITI, 'Levandulová limonáda', '15 minut + chlazení', '1 litr', '6 klasů',
        ['6 klasů levandule', '3 lžíce cukru', '2 citrony', '1 l vody'],
        ['Květy s cukrem zalijte 250 ml horké vody a nechte 10 minut louhovat.', 'Sceďte, přidejte citronovou šťávu.', 'Dolijte studenou vodou. S citronem limonáda zrůžoví.'],
        'Louhujte krátce, jinak bude chutnat po mýdle.'),
    ],
  },

  levandin: {
    jakTrhat: 'Stříhejte dlouhé stonky s klasy, až se otevře asi polovina kvítků.',
    vZime: 'Sušené klasy voní celý rok.',
    upozorneni:
      'Levandule na olej (levandin) má víc kafru než pravá levandule. Do jídla a do čaje se nehodí. Olej je jen na kůži, ne dovnitř.',
    recepty: [
      r(DOMOV, 'Vonný sáček do skříně', '10 minut + týden sušení', '3 sáčky', '20 klasů',
        ['20 klasů levandinu', '3 plátěné sáčky'],
        ['Klasy svažte a nechte týden schnout ve stínu.', 'Květy sdrhněte do misky.', 'Naplňte sáčky a dejte je mezi prádlo. Odhání i moly.']),
      r(LEKARNA, 'Levandulový olej na masáž a do koupele', '15 minut + 3 týdny louhování', '1 lahvička', '15 klasů',
        ['2 hrsti usušených květů levandinu', '250 ml slunečnicového nebo mandlového oleje', 'tmavá lahvička'],
        ['Květy nasypte do čisté sklenice a zalijte olejem, aby byly celé ponořené.', 'Nechte 3 týdny v teple a stínu, občas protřepejte.', 'Sceďte přes plátno do tmavé lahvičky.'],
        'Používejte jen sušené květy. V čerstvých je voda a olej by mohl plesnivět.'),
      r(DOMOV, 'Levandulový ocet na úklid', '5 minut + 2 týdny louhování', '500 ml', '10 klasů',
        ['10 klasů levandinu', '500 ml bílého octa', 'rozprašovač'],
        ['Klasy dejte do lahve a zalijte octem.', 'Nechte 2 týdny louhovat a sceďte.', 'Řeďte 1 : 1 vodou a používejte na kuchyňskou linku nebo okna. Nedávejte na mramor.']),
    ],
  },

  // ───────────── Truhlík 2: Bylinky našich babiček ─────────────

  petrzel: {
    jakTrhat: 'Berte vnější stonky u země, střed nechte dorůstat.',
    vZime: 'Snese i mráz, takže se dá často trhat i v zimě.',
    recepty: [
      r(JIDLO, 'Bulgurový salát s petrželí', '20 minut', '4 porce', '2 velké hrsti',
        ['100 g bulguru', '2 velké hrsti petržele', 'hrst máty', '3 rajčata', '1/2 okurky', '2 citrony', '4 lžíce olivového oleje', 'sůl'],
        ['Bulgur zalijte vroucí vodou, přikryjte a nechte 15 minut nabobtnat.', 'Petržel a mátu nasekejte nadrobno, zeleninu na kostičky.', 'Vše promíchejte s citronovou šťávou, olejem a solí.'],
        'Správný tabule je hlavně zelený. Petržele dejte klidně víc než bulguru.'),
      r(JIDLO, 'Petrželové máslo', '10 minut', '1 váleček', 'hrst',
        ['125 g změklého másla', 'hrst petržele', '1 stroužek česneku', 'kůra z 1/2 citronu', 'sůl'],
        ['Petržel nasekejte nadrobno a česnek prolisujte.', 'Vmíchejte do másla s kůrou a solí.', 'Zabalte do pečicího papíru do válečku a nechte ztuhnout v lednici.']),
      r(JIDLO, 'Gremolata na polévku a rybu', '5 minut', '4 porce', 'hrst',
        ['hrst petržele', '1 stroužek česneku', 'kůra z 1 citronu'],
        ['Petržel nasekejte co nejjemněji.', 'Přidejte prolisovaný česnek a kůru.', 'Sypte až na hotové jídlo, nevařte ji.']),
      r(ZASOBA, 'Petržel do mrazáku', '10 minut', '1 dóza', 'celý svazek',
        ['svazek petržele'],
        ['Petržel opláchněte a důkladně osušte utěrkou.', 'Nasekejte ji a nasypte volně do dózy nebo sáčku.', 'Zmrazte. Pak stačí nabrat lžičkou přímo do hrnce.']),
    ],
  },

  libecek: {
    jakTrhat: 'Stačí jeden vnější list, má opravdu silnou chuť.',
    vZime: 'Použijte libečkovou sůl nebo mražené lístky.',
    recepty: [
      r(JIDLO, 'Bramborová polévka s libečkem', '35 minut', '4 porce', '1 list',
        ['500 g brambor', '1 mrkev', '1 cibule', '1 list libečku', '1 l vody nebo vývaru', '1 lžíce másla', 'sůl, pepř'],
        ['Cibuli osmahněte na másle.', 'Přidejte nakrájené brambory a mrkev, zalijte a vařte 20 minut.', 'Přidejte nasekaný libeček a vařte ještě 5 minut.']),
      r(ZASOBA, 'Libečková sůl do polévek', '10 minut + 2 dny sušení', '1 sklenička', '6 listů',
        ['6 listů libečku', '150 g hrubé soli'],
        ['Listy rozmixujte se solí.', 'Rozprostřete na talíř a nechte 2 dny proschnout.', 'Uložte do skleničky. Jedna lžička nahradí kostku bujónu.']),
      r(JIDLO, 'Rajčatový salát s libečkem', '10 minut', '2 porce', '4 lístky',
        ['4 zralá rajčata', '1/2 červené cibule', '4 lístky libečku', '2 lžíce oleje', '1 lžíce octa', 'sůl'],
        ['Rajčata nakrájejte na měsíčky a cibuli na tenko.', 'Libeček nasekejte nadrobno.', 'Vše promíchejte s olejem, octem a solí a nechte 10 minut odležet.']),
    ],
  },

  koriandr: {
    jakTrhat: 'Stříhejte vnější stonky, střed nechte růst.',
    vZime: 'Sušením vůni ztrácí, lepší je nasekat ho do mrazáku.',
    recepty: [
      r(JIDLO, 'Rajčatová salsa s koriandrem', '10 minut', '4 porce', 'hrst',
        ['4 rajčata', '1/2 červené cibule', '1 limetka', 'hrst koriandru', '1/2 chilli papričky', 'sůl'],
        ['Rajčata a cibuli nakrájejte na drobné kostičky.', 'Koriandr nasekejte i se stonky, jsou nejvoňavější.', 'Promíchejte s limetkou, chilli a solí.']),
      r(JIDLO, 'Zelené chutney', '10 minut', '1 miska', '2 hrsti',
        ['2 hrsti koriandru', 'hrst máty', '1 zelená paprička', '1 kousek zázvoru', 'šťáva z 1 limetky', '3 lžíce jogurtu', 'sůl'],
        ['Všechno dejte do mixéru.', 'Rozmixujte na hladkou zelenou omáčku.', 'Podávejte k rýži, plackám nebo grilované zelenině.']),
      r(JIDLO, 'Okurkový salát se sezamem', '10 minut', '2 porce', 'malá hrst',
        ['1 okurka', '1 lžíce sójové omáčky', '1 lžíce rýžového octa', '1 lžička sezamového oleje', '1 lžíce sezamu', 'malá hrst koriandru'],
        ['Okurku rozbijte válečkem a natrhejte na kousky.', 'Smíchejte se sójovou omáčkou, octem a olejem.', 'Posypte sezamem a koriandrem.'],
        'Komu koriandr chutná jako mýdlo, ten ho může nahradit petrželí a mátou.'),
    ],
  },

  kerblik: {
    jakTrhat: 'Berte mladé lístky dřív, než rostlina vykvete.',
    vZime: 'Používejte čerstvý, sušený skoro nechutná.',
    upozorneni:
      'Kerblík se podobá jedovatému bolehlavu a tetuše. Trhejte ho jen tady v truhlíku, nikdy ne v přírodě.',
    recepty: [
      r(JIDLO, 'Jarní kerblíková polévka', '25 minut', '4 porce', '2 hrsti',
        ['2 hrsti kerblíku', '2 brambory', '1 cibule', '1 l vývaru', '100 ml smetany', '1 lžíce másla', 'sůl'],
        ['Cibuli osmahněte na másle, přidejte nakrájené brambory a vývar.', 'Vařte 15 minut, pak přidejte kerblík.', 'Rozmixujte, zjemněte smetanou a osolte.']),
      r(JIDLO, 'Míchaná vajíčka s kerblíkem', '10 minut', '2 porce', 'hrst',
        ['4 vejce', '1 lžíce másla', 'hrst kerblíku', 'sůl'],
        ['Vejce rozšlehejte se solí.', 'Na másle je pomalu míchejte, dokud nejsou krémová.', 'Stáhněte z ohně a vmíchejte nasekaný kerblík.']),
      r(JIDLO, 'Jarní tvaroh s kerblíkem', '10 minut', '4 porce', 'hrst',
        ['250 g tvarohu', '3 lžíce zakysané smetany', 'hrst kerblíku', '3 ředkvičky', 'sůl, pepř'],
        ['Tvaroh rozmíchejte se smetanou.', 'Vmíchejte nasekaný kerblík a nastrouhané ředkvičky.', 'Osolte a namažte na chleba.'],
        'Kerblík chutná jemně po anýzu. Nevařte ho, vůně by zmizela.'),
    ],
  },

  celer: {
    jakTrhat: 'Odlomte jeden vnější řapík i s listy.',
    vZime: 'Listy zamrazte nebo usušte do polévek.',
    recepty: [
      r(JIDLO, 'Zeleninový vývar s celerem', '1 hodina', '2 litry', '3 řapíky',
        ['3 řapíky listového celeru i s listy', '2 mrkve', '1 petržel', '1 cibule ve slupce', '5 kuliček pepře', '2 l vody', 'sůl'],
        ['Zeleninu nakrájejte na velké kusy, cibuli jen rozpulte.', 'Zalijte vodou a pomalu vařte hodinu.', 'Sceďte a osolte. Vývar vydrží v lednici 4 dny.']),
      r(ZASOBA, 'Celerová sůl', '15 minut + 3 dny sušení', '1 sklenička', 'velká hrst listů',
        ['velká hrst celerových listů', '100 g hrubé soli'],
        ['Listy usušte na papíře, až šustí.', 'Rozdrťte je v hmoždíři se solí.', 'Uložte do skleničky. Je skvělá na rajčata a vejce.']),
      r(JIDLO, 'Čočková polévka s celerovou natí', '40 minut', '4 porce', 'hrst listů',
        ['200 g červené čočky', '1 cibule', '1 mrkev', '1 l vody', 'hrst celerových listů', '1 lžička kmínu', 'citron', 'sůl'],
        ['Cibuli a mrkev osmahněte s kmínem.', 'Přidejte čočku a vodu a vařte 20 minut.', 'Vmíchejte nasekané listy, zakápněte citronem a osolte.']),
    ],
  },

  majoranka: {
    jakTrhat: 'Stříhejte horní polovinu stonku, nejlépe před květem.',
    vZime: 'Sušená voní víc než čerstvá.',
    recepty: [
      r(JIDLO, 'Bramboračka', '45 minut', '4 porce', '4 stonky',
        ['500 g brambor', '1 mrkev', '1 petržel', 'kousek celeru', '1 cibule', 'hrst sušených hub', '2 stroužky česneku', '4 stonky majoránky', '1 lžíce mouky', '1 lžíce másla', 'sůl, kmín'],
        ['Houby namočte. Cibuli osmahněte na másle, zaprašte moukou.', 'Přidejte nakrájenou zeleninu, brambory, houby i s vodou, kmín a 1,2 l vody.', 'Vařte 25 minut, nakonec přidejte česnek a otrhanou majoránku.']),
      r(JIDLO, 'Česnečka', '25 minut', '4 porce', '2 stonky',
        ['4 brambory', '6 stroužků česneku', '1 l vývaru', '2 stonky majoránky', '1 lžička kmínu', 'krutony', 'sýr', 'sůl'],
        ['Brambory nakrájejte na kostky a uvařte ve vývaru s kmínem.', 'Odstavte, vmíchejte prolisovaný česnek a majoránku.', 'Podávejte s krutony a nastrouhaným sýrem.']),
      r(JIDLO, 'Fazolová pomazánka s majoránkou', '10 minut', '4 porce', '2 stonky',
        ['1 plechovka bílých fazolí', '1 malá cibule', '1 lžíce hořčice', '2 stonky majoránky', '2 lžíce oleje', 'sůl, pepř'],
        ['Fazole sceďte a rozmačkejte vidličkou.', 'Přidejte najemno nakrájenou cibuli, hořčici a olej.', 'Vmíchejte otrhanou majoránku a dochuťte.']),
      r(JIDLO, 'Bramborák z trouby', '1 hodina', '1 plech', '3 stonky',
        ['1 kg brambor', '2 vejce', '4 lžíce hladké mouky', '4 stroužky česneku', '3 stonky majoránky', 'olej', 'sůl, kmín'],
        ['Brambory nastrouhejte najemno a vymačkejte z nich vodu.', 'Smíchejte s vejci, moukou, česnekem, majoránkou, solí a kmínem.', 'Rozetřete na plech s olejem a pečte 40 minut na 200 °C, až je okraj křupavý.']),
    ],
  },

  // ───────────── Truhlík 3: Svěží truhlík ─────────────

  mata: {
    jakTrhat: 'Uštípněte vršek stonku těsně nad párem listů. Rostlina se pak rozvětví.',
    vZime: 'Ze sušené stačí 1 lžička na hrnek.',
    recepty: [
      r(PITI, 'Čerstvý mátový čaj', '8 minut', '2 hrnky', '15 lístků',
        ['15 lístků máty', '500 ml vody', '2 plátky citronu', 'med podle chuti'],
        ['Lístky opláchněte a lehce promněte v dlani.', 'Zalijte vodou těsně po varu a přikryjte.', 'Po 5 až 7 minutách sceďte, přidejte citron a med.'],
        'Vroucí voda mátě ubírá sladkost. Nechte ji chvilku po varu odpočinout.'),
      r(JIDLO, 'Mátový jogurt k pečené zelenině', '10 minut', '4 porce', 'hrst',
        ['300 g bílého jogurtu', 'hrst máty', '1 stroužek česneku', '1 lžíce citronové šťávy', 'sůl'],
        ['Mátu najemno nasekejte.', 'Česnek prolisujte a smíchejte s jogurtem, mátou a citronem.', 'Osolte a nechte 10 minut odležet.']),
      r(JIDLO, 'Hrášková polévka s mátou', '20 minut', '4 porce', 'hrst',
        ['500 g mraženého hrášku', '1 cibule', '800 ml zeleninového vývaru', 'hrst máty', '100 ml smetany', '1 lžíce másla'],
        ['Cibuli nakrájejte a na másle osmahněte dosklovita.', 'Přidejte hrášek a vývar a vařte 5 minut.', 'Vmíchejte mátu, rozmixujte a zjemněte smetanou.'],
        'Mátu přidejte až na konci, jinak zhnědne.'),
      r(ZASOBA, 'Mátový sirup', '20 minut + noc louhování', '500 ml', '3 hrsti',
        ['3 hrsti máty', '500 ml vody', '400 g cukru', '1 citron'],
        ['Vodu s cukrem povařte, až se cukr rozpustí.', 'Odstavte, přidejte mátu a citron na plátky a nechte přes noc louhovat.', 'Sceďte, znovu krátce povařte a nalijte do čistých lahví. Vydrží v lednici měsíc.']),
    ],
  },

  cokolada: {
    recepty: [
      r(PITI, 'Kakao s čokoládovou mátou', '10 minut', '2 hrnky', '8 lístků',
        ['500 ml mléka', '2 lžíce kakaa', '2 lžíce cukru', '8 lístků čokoládové máty'],
        ['Mléko zahřejte s lístky, ale nevařte.', 'Nechte 5 minut louhovat a lístky vyndejte.', 'Rozšlehejte v něm kakao s cukrem.']),
    ],
  },

  pomeranc: {
    recepty: [
      r(JIDLO, 'Pomerančový salát s mátou', '10 minut', '2 porce', '8 lístků',
        ['3 pomeranče', '8 lístků pomerančové máty', '1 lžička medu', 'hrst vlašských ořechů'],
        ['Pomeranče oloupejte a nakrájejte na kolečka.', 'Pokapejte medem a posypte natrhanými lístky.', 'Nakonec přidejte nasekané ořechy.']),
    ],
  },

  marocka: {
    recepty: [
      r(PITI, 'Marocký mátový čaj', '10 minut', '4 skleničky', 'velká hrst',
        ['1 lžička zeleného čaje', 'velká hrst marocké máty', '2–3 lžíce cukru', '750 ml vody'],
        ['Čaj spařte trochou horké vody a vodu slijte.', 'Přidejte mátu a cukr a zalijte vodou těsně po varu.', 'Po 4 minutách několikrát přelijte z konvice do skleničky a zpět, ať se promíchá.']),
    ],
  },

  jablecna: {
    recepty: [
      r(PITI, 'Jablečná limonáda s mátou', '5 minut', '1 litr', '10 lístků',
        ['500 ml jablečného moštu', '500 ml perlivé vody', '10 lístků jablečné máty', 'plátky jablka', 'led'],
        ['Lístky promněte v dlani a dejte do džbánu.', 'Přidejte plátky jablka a led.', 'Zalijte moštem a perlivou vodou.']),
    ],
  },

  medunka: {
    jakTrhat: 'Stříhejte vršky stonků, nejlépe před kvetením.',
    vZime: 'Sušením ztrácí vůni, lepší je zamrazit lístky v ledu.',
    recepty: [
      r(PITI, 'Meduňkový čaj na večer', '10 minut', '2 hrnky', 'hrst',
        ['hrst meduňky', '500 ml vody', 'med podle chuti'],
        ['Lístky opláchněte a natrhejte.', 'Zalijte horkou, ne vroucí vodou a přikryjte.', 'Po 8 minutách sceďte a osladte medem.'],
        'Meduňka zklidňuje. Večer se hodí víc než černý čaj.'),
      r(PITI, 'Meduňková limonáda', '15 minut', '1 litr', '2 hrsti',
        ['2 hrsti meduňky', '1 citron', '3 lžíce cukru nebo medu', '1 l vody', 'led'],
        ['Meduňku s cukrem a nastrouhanou citronovou kůrou rozdrťte ve džbánu.', 'Přidejte citronovou šťávu a vodu a nechte 10 minut stát.', 'Sceďte a podávejte s ledem.']),
      r(JIDLO, 'Jahody s meduňkou', '10 minut', '4 porce', '10 lístků',
        ['500 g jahod', '10 lístků meduňky', '1 lžíce cukru', '1 lžička citronové šťávy'],
        ['Jahody rozpulte.', 'Meduňku nakrájejte na tenké nudličky.', 'Promíchejte s cukrem a citronem a nechte chvíli odpočinout.']),
      r(ZASOBA, 'Meduňka v ledových kostkách', '10 minut', '1 tvořítko', 'hrst',
        ['hrst meduňky', 'voda'],
        ['Do každého důlku tvořítka dejte 2–3 lístky.', 'Zalijte vodou a zmrazte.', 'Kostky dávejte do limonády nebo je zalijte horkou vodou na čaj.']),
    ],
  },

  marinka: {
    jakTrhat: 'Ustřihněte stonky těsně před květem nebo na jeho začátku, v dubnu a květnu.',
    vZime: 'Usušená voní po čerstvém seně a vanilce ještě silněji.',
    upozorneni:
      'Mařinka obsahuje kumarin, který ve větším množství škodí játrům a bolí z něj hlava. Dávejte jen pár stonků na litr, louhujte krátce a nepijte to každý den. Ne pro těhotné a malé děti.',
    recepty: [
      r(PITI, 'Májový nápoj bez alkoholu', '10 minut + 30 minut louhování', '1 litr', '5 stonků',
        ['5 stonků mařinky', '500 ml jablečného moštu', '500 ml perlivé vody', '1 citron', 'jahody na ozdobu'],
        ['Stonky nechte den zavadnout. Teprve pak začnou vonět.', 'Svažte je a ponořte do moštu tak, aby řezy koukaly ven. Nechte 30 minut louhovat.', 'Vyndejte je, dolijte perlivou vodou a přidejte citron a jahody.'],
        'V Německu se takhle dělá Maibowle s vínem. Ponechte stonky lístky dolů, ať se nevylouhuje hořkost z řezu.'),
      r(ZASOBA, 'Mařinkový sirup', '20 minut + den louhování', '500 ml', '10 stonků',
        ['10 zavadlých stonků mařinky', '500 ml vody', '400 g cukru', '1 citron'],
        ['Vodu s cukrem a citronem na plátky povařte.', 'Odstavte, vložte mařinku a nechte den louhovat.', 'Sceďte a slijte do čisté lahve. Ředí se 1 : 10.']),
      r(DOMOV, 'Vonný sáček do prádla', '5 minut + týden sušení', '2 sáčky', '10 stonků',
        ['10 stonků mařinky', '2 plátěné sáčky'],
        ['Stonky svažte a zavěste do stínu.', 'Po týdnu je rozdrobte do sáčků.', 'Dejte do skříně. Prádlo bude vonět po seně a moli se mu vyhnou.']),
    ],
  },

  santa: {
    jakTrhat: 'Ustřihněte vršky stonků, nejlépe na začátku květu.',
    vZime: 'Usušená vydrží voňavá celou zimu, kočky ji najdou i ve skříni.',
    upozorneni: 'Šantový čaj nepijte v těhotenství a nedávejte ho malým dětem.',
    recepty: [
      r(PITI, 'Šantový čaj na klidný večer', '10 minut', '1 hrnek', '1 vršek',
        ['1 vršek šanty (nebo 1 lžička sušené)', '250 ml vody', 'med', 'plátek citronu'],
        ['Šantu zalijte horkou vodou a přikryjte.', 'Po 5 minutách sceďte.', 'Osladte medem a přidejte citron. Chutná mátově a lehce hořce.'],
        'Lidově se pije na uklidnění a lepší spánek, podobně jako meduňka.'),
      r(DOMOV, 'Hračka pro kočku', '10 minut + týden sušení', '1 hračka', '5 vršků',
        ['5 vršků šanty', 'stará ponožka nebo kousek látky', 'trochu vaty'],
        ['Šantu usušte a rozdrobte.', 'Smíchejte s vatou a nacpěte do ponožky.', 'Pevně zavažte. Kočky ji budou válet a olizovat, je to pro ně neškodné.'],
        'Asi třetina koček na šantu nereaguje. To je v pořádku, jen to po nich zdědily.'),
    ],
  },

  // ───────────── Truhlík 4: Bazalky a sladké listy ─────────────

  lipie: {
    jakTrhat: 'Utrhněte jeden lístek, víc opravdu nepotřebujete.',
    vZime: 'Mráz nesnese, na zimu ji schováváme dovnitř.',
    upozorneni:
      'Lipie je až tisíckrát sladší než cukr, ale obsahuje i hodně kafru. Jen ochutnejte, nepoužívejte ji místo cukru. Nedávejte ji dětem a v těhotenství ji neochutnávejte vůbec.',
    recepty: [
      r(JIDLO, 'Lísteček na ochutnání', '1 minuta', '1 ochutnávka', '1 lístek',
        ['1 lístek lipie'],
        ['Lístek opláchněte.', 'Rozkousejte jen jeho kousek a chvíli ho držte na jazyku.', 'Nejdřív ucítíte sladkost, pak hořkou kafrovou dochuť. Pak lístek vyplivněte.'],
        'Sladká látka se jmenuje hernandulcin. Aztékové bylinu znali pod jménem tzopelic-xihuitl, sladká bylina.'),
    ],
  },

  stevie: {
    jakTrhat: 'Ustřihněte vršek stonku, rostlina se rozvětví a bude hustší.',
    vZime: 'Mráz nesnese. Usušené lístky sladí celý rok.',
    recepty: [
      r(PITI, 'Citronová limonáda se stévií', '10 minut', '1 litr', '8 lístků',
        ['8 lístků stévie', '2 citrony', '1 l vody', 'led'],
        ['Lístky zalijte 200 ml horké vody a nechte 10 minut louhovat.', 'Sceďte a přidejte citronovou šťávu.', 'Dolijte studenou vodou a ochutnejte. Sladkost přidávejte opatrně.']),
      r(ZASOBA, 'Sušená stévie místo cukru', '10 minut + týden sušení', '1 sklenička', 'celé stonky',
        ['několik stonků stévie'],
        ['Stonky svažte a zavěste do stínu.', 'Suché lístky otrhejte a rozdrťte na prášek.', 'Špetka prášku osladí hrnek čaje.'],
        'Prášek je zelený a má lehce lékořicovou chuť, na pečení se moc nehodí.'),
      r(PITI, 'Bylinkový čaj bez cukru', '10 minut', '2 hrnky', '2 lístky',
        ['2 lístky stévie', 'hrst máty nebo meduňky', '500 ml vody'],
        ['Všechny lístky dejte do konvice.', 'Zalijte horkou vodou a nechte 7 minut louhovat.', 'Sceďte. Sladký je i bez cukru.']),
    ],
  },

  verbena: {
    jakTrhat: 'Zaštípněte konec větvičky nad trojicí listů.',
    vZime: 'Sušené lístky drží citronovou vůni celé měsíce.',
    recepty: [
      r(PITI, 'Verbenový čaj', '8 minut', '2 hrnky', '10 lístků',
        ['10 lístků citronové verbeny', '500 ml vody'],
        ['Lístky zalijte horkou vodou.', 'Nechte 5 minut louhovat.', 'Pijte bez cukru. Voní víc po citronu než citron sám.']),
      r(PITI, 'Ledový čaj s verbenou', '10 minut + chlazení', '1 litr', '15 lístků',
        ['15 lístků verbeny', '1 sáček zeleného čaje', '2 lžíce medu', '1 l vody', 'led'],
        ['Verbenu a čaj zalijte 500 ml horké vody.', 'Po 3 minutách vyndejte čaj, verbenu nechte ještě 10 minut.', 'Sceďte, rozmíchejte med a dolijte studenou vodou s ledem.']),
      r(ZASOBA, 'Verbenový cukr', '5 minut', '1 sklenička', '10 lístků',
        ['10 lístků verbeny', '200 g cukru'],
        ['Lístky rozmixujte s cukrem.', 'Rozprostřete na talíř a nechte den proschnout.', 'Uložte do skleničky. Sypte na jahody nebo do bábovky.']),
    ],
  },

  bazalka: {
    jakTrhat: 'Zaštípněte celý vršek nad dvojicí listů, ne jednotlivé velké listy.',
    vZime: 'Místo sušené použijte kostku z mrazáku.',
    recepty: [
      r(JIDLO, 'Bazalkové pesto', '10 minut', '1 sklenička', '3 hrsti',
        ['3 hrsti bazalky', '30 g piniových oříšků nebo slunečnicových semínek', '40 g parmazánu', '1 stroužek česneku', '100 ml olivového oleje', 'sůl'],
        ['Oříšky opražte nasucho dozlatova.', 'Rozmixujte je s bazalkou, česnekem a sýrem.', 'Za stálého mixování přilévejte olej. Osolte.'],
        'Zalité vrstvou oleje vydrží v lednici týden.'),
      r(JIDLO, 'Rajčata s mozzarellou a bazalkou', '10 minut', '2 porce', '10 lístků',
        ['3 zralá rajčata', '1 mozzarella', '10 lístků bazalky', 'olivový olej', 'sůl, pepř'],
        ['Rajčata a mozzarellu nakrájejte na plátky.', 'Střídejte je na talíři s lístky bazalky.', 'Pokapejte olejem, osolte a opepřete.']),
      r(JIDLO, 'Topinky s rajčaty a bazalkou', '10 minut', '2 porce', '8 lístků',
        ['4 krajíčky chleba', '2 zralá rajčata', '1 stroužek česneku', '8 lístků bazalky', 'olivový olej', 'sůl'],
        ['Chleba opečte a potřete rozpůleným česnekem.', 'Rajčata nakrájejte na kostičky a smíchejte s natrhanou bazalkou, olejem a solí.', 'Rozložte na topinky a hned podávejte.']),
      r(ZASOBA, 'Bazalka v ledových kostkách', '10 minut', '1 tvořítko', '2 hrsti',
        ['2 hrsti bazalky', 'olivový olej'],
        ['Bazalku nasekejte nadrobno.', 'Nasypte do tvořítka na led a zalijte olejem.', 'Zmrazte. Kostku pak hoďte rovnou do omáčky.']),
    ],
  },

  bazalkac: {
    recepty: [
      r(PITI, 'Limonáda s citronovou bazalkou', '10 minut', '1 litr', '15 lístků',
        ['15 lístků citronové bazalky', '2 limetky', '3 lžíce cukru', '1 l perlivé vody', 'led'],
        ['Lístky rozdrťte s cukrem ve džbánu.', 'Přidejte limetkovou šťávu a led.', 'Dolijte perlivou vodou a promíchejte.']),
    ],
  },

  bazalkaf: {
    recepty: [
      r(ZASOBA, 'Růžový bazalkový ocet', '5 minut + 2 týdny', '500 ml', '2 hrsti',
        ['2 hrsti fialové bazalky', '500 ml bílého vinného octa'],
        ['Bazalku dejte do čisté lahve.', 'Zalijte octem a nechte 2 týdny ve stínu.', 'Ocet zrůžoví. Sceďte a používejte do salátů.']),
    ],
  },

  // ───────────── Truhlík 5: Bylinky našich předků ─────────────

  rymovnik: {
    jakTrhat: 'Odlomte jeden dužnatý list u stonku.',
    vZime: 'Mráz nesnese, na zimu ho schováváme dovnitř. Ze sušených listů čaj nepřipravujte.',
    upozorneni:
      'Rýmovník je lidový pomocník, ne lék. Čaj pijte nejvýš 3× denně a jen pár dní, ne v těhotenství, při kojení ani u malých dětí. Když rýma trvá přes týden nebo máte horečku, zajděte k lékaři.',
    recepty: [
      r(LEKARNA, 'Lísteček na ucpaný nos', '1 minuta', '1 použití', '1 lístek',
        ['1 lístek rýmovníku'],
        ['Lístek promněte mezi prsty, až pustí šťávu.', 'Přičichněte k němu a pomalu se nadechujte. Voní silně, trochu jako eukalyptus.', 'Můžete ho mít večer u postele v misce.'],
        'Šťávu si do nosu nekapejte, sliznici by mohla podráždit.'),
      r(PITI, 'Čaj z rýmovníku s medem', '5 minut', '1 hrnek', '1–3 lístky',
        ['1–3 čerstvé lístky rýmovníku', '250 ml vody', '1 lžička medu', 'plátek citronu'],
        ['Lístky natrhejte a zalijte vroucí vodou.', 'Po 3 minutách sceďte. Déle ne, bude hořký.', 'Až trochu vychladne, přidejte med a citron.']),
      r(ZASOBA, 'Rýmovníkový sirup', '20 minut + noc louhování', '300 ml', '10 lístků',
        ['10 lístků rýmovníku', '300 ml vody', '250 g cukru', '1 citron'],
        ['Vodu s cukrem povařte, až se cukr rozpustí.', 'Odstavte, přidejte natrhané lístky a citron a nechte přes noc louhovat.', 'Sceďte do čisté lahvičky. Lžička do horkého čaje, v lednici vydrží 3 týdny.']),
      r(JIDLO, 'Černé fazole s rýmovníkem', '20 minut', '2 porce', '2 lístky',
        ['1 plechovka černých fazolí', '1 cibule', '1 stroužek česneku', '2 lístky rýmovníku', '1 lžička kmínu', '1 lžíce oleje', 'limetka', 'sůl'],
        ['Cibuli a česnek osmahněte na oleji s kmínem.', 'Přidejte fazole i s trochou nálevu a nasekané lístky.', 'Duste 10 minut, dochuťte limetkou a solí. Podávejte s rýží.'],
        'V Karibiku se rýmovníku říká kubánské oregano a vaří se s ním fazole a maso.'),
    ],
  },

  anginovnik: {
    jakTrhat: 'Ustřihněte jeden list u země. Kořen nevyrývejte.',
    vZime: 'Listy na zimu zatáhnou. Na podzim zůstanou černé semeníky.',
    upozorneni:
      'Kořen angínovníku je jedovatý a do domácí léčby nepatří. Z listů se v lidovém léčitelství dělá jen kloktadlo, které se nepolyká. Ne pro děti a těhotné. Angínu kloktadlo nevyléčí, s horečkou a bílými čepy na mandlích patříte k lékaři.',
    recepty: [
      r(LEKARNA, 'Kloktadlo z listu', '15 minut', '2 kloktání', '1 list',
        ['1 list angínovníku (asi 1 lžička nasekaného)', '250 ml vody', 'špetka soli', 'pár lístků šalvěje (nemusí být)'],
        ['List nasekejte a zalijte vroucí vodou, můžete přidat šalvěj.', 'Nechte 10 minut přikryté, sceďte a přidejte sůl.', 'Vlažným nálevem kloktejte 2–3× denně. Nepolykejte ho a pak vypláchněte ústa vodou.']),
      r(DOMOV, 'Černé semeníky do vázy', '5 minut', '1 vázička', '3 stonky',
        ['3 stonky s otevřenými semeníky'],
        ['Na podzim ustřihněte stonky, až semeníky prasknou.', 'Uvnitř jsou lesklá černá semínka jako ostružina.', 'Dejte je do vázy bez vody. Vydrží celou zimu.'],
        'Kvůli těmhle plodům se mu anglicky říká blackberry lily. Semínka nejezte.'),
    ],
  },

  krez: {
    jakTrhat: 'Stříhejte mladé rostlinky nůžkami kousek nad zemí.',
    vZime: 'Doma na vatě vyroste i v lednu.',
    recepty: [
      r(JIDLO, 'Vajíčko s řeřichou na chlebu', '10 minut', '2 porce', 'hrst',
        ['2 krajíce chleba', 'máslo', '2 vejce natvrdo', 'hrst řeřichy', 'sůl'],
        ['Chleba namažte máslem.', 'Obložte plátky vajec a osolte.', 'Navrch nasypte hodně řeřichy.']),
      r(JIDLO, 'Řeřichová pomazánka', '10 minut', '4 porce', '2 hrsti',
        ['250 g tvarohu', '2 lžíce zakysané smetany', '2 hrsti řeřichy', '1 jarní cibulka', 'sůl'],
        ['Tvaroh rozmíchejte se smetanou.', 'Vmíchejte nastříhanou řeřichu a cibulku.', 'Osolte a namažte na chleba.']),
      r(JIDLO, 'Ředkvičkový salát s řeřichou', '10 minut', '2 porce', 'hrst',
        ['1 svazek ředkviček', '1/2 okurky', 'hrst řeřichy', '2 lžíce jogurtu', '1 lžička hořčice', 'sůl'],
        ['Ředkvičky a okurku nakrájejte na tenké plátky.', 'Jogurt smíchejte s hořčicí a solí.', 'Promíchejte se zeleninou a posypte řeřichou.']),
      r(ZASOBA, 'Řeřicha na parapetu', '5 minut + 1 týden růstu', '1 miska', '1 lžíce semínek',
        ['1 lžíce semínek řeřichy', 'vata nebo papírové ubrousky', 'mělká miska'],
        ['Na dno misky dejte vatu a pořádně ji navlhčete.', 'Hustě na ni nasypte semínka.', 'Držte vlhkou na světle. Za týden můžete stříhat.'],
        'Klíčí tak rychle, že je to ideální první pěstování s dětmi.'),
    ],
  },

  trezalka: {
    jakTrhat: 'Stříhejte horní třetinu kvetoucích stonků, nejlépe kolem svatého Jana (24. června).',
    vZime: 'Sušená nať vydrží do dalšího léta, olej rok.',
    upozorneni:
      'Třezalka zvyšuje citlivost kůže na slunce: po namazání olejem na slunce nechoďte. Čaj snižuje účinek mnoha léků, i hormonální antikoncepce, léků na ředění krve, srdce, transplantace a antidepresiv. Berete-li jakékoli léky, poraďte se nejdřív s lékařem nebo lékárníkem. Ne v těhotenství, při kojení a u dětí.',
    recepty: [
      r(LEKARNA, 'Třezalkový (červený) olej', '20 minut + 4 týdny louhování', '1 lahvička', '2 hrsti květů',
        ['2 hrsti květů a poupat třezalky', '250 ml olivového oleje', 'čistá sklenice', 'tmavá lahvička'],
        ['Květy nechte pár hodin zavadnout na papíře, ať v nich není moc vody.', 'Natlačte je do sklenice a zalijte olejem, aby byly celé ponořené.', 'Postavte na teplé okno a 4 týdny denně protřepejte. Olej zčervená.', 'Sceďte přes plátno do tmavé lahvičky a uložte do chladu.'],
        'Lidově se používá na drobné odřeniny, modřiny a na masáž ztuhlých zad. Jen na kůži a ne na slunce.'),
      r(PITI, 'Třezalkový čaj', '15 minut', '1 hrnek', '1 kvetoucí vršek',
        ['1–2 lžičky sušené natě (nebo 1 čerstvý kvetoucí vršek)', '250 ml vody'],
        ['Nať zalijte vroucí vodou a přikryjte.', 'Po 10 minutách sceďte.', 'Pijte nejvýš 2 hrnky denně a jen pár týdnů. Přečtěte si upozornění výš.'],
        'Lidově se pije na nervozitu a špatnou náladu. Když trápí dlouho, je lepší to probrat s lékařem.'),
      r(LEKARNA, 'Mast z třezalkového oleje', '20 minut', '1 kelímek', 'z oleje',
        ['100 ml třezalkového oleje', '10 g včelího vosku', 'malý kelímek'],
        ['Vosk rozpusťte ve vodní lázni.', 'Vmíchejte olej a hned slijte do kelímku.', 'Nechte ztuhnout a uložte do chladu. Mažte na suchou a popraskanou kůži.']),
    ],
  },

  stovik: {
    jakTrhat: 'Berte mladé listy, staré jsou tuhé a hodně kyselé.',
    vZime: 'Zatáhne do země a na jaře vyroste znovu.',
    upozorneni:
      'Šťovík obsahuje kyselinu šťavelovou. Jezte ho s mírou a s mléčnými výrobky. Kdo má ledvinové kameny nebo dnu, raději ať ho vynechá.',
    recepty: [
      r(JIDLO, 'Šťovíková polévka', '25 minut', '4 porce', '2 hrsti',
        ['2 hrsti šťovíku', '3 brambory', '1 cibule', '1 l vývaru', '100 ml smetany', '1 lžíce másla', 'sůl'],
        ['Cibuli osmahněte na másle, přidejte nakrájené brambory a vývar.', 'Vařte 15 minut, pak přidejte nasekaný šťovík. Zhnědne, to je v pořádku.', 'Rozmixujte a zjemněte smetanou.']),
      r(JIDLO, 'Jarní salát se šťovíkem', '10 minut', '2 porce', 'hrst',
        ['hlávkový salát', 'hrst mladého šťovíku', '1 jablko', '2 lžíce oleje', '1 lžička medu', 'sůl'],
        ['Salát a šťovík natrhejte.', 'Přidejte jablko nakrájené na tenké plátky.', 'Zakápněte olejem smíchaným s medem a solí. Šťovík nahradí ocet.']),
      r(JIDLO, 'Vajíčka s kyselým šťovíkem', '10 minut', '2 porce', 'hrst',
        ['4 vejce', '1 lžíce másla', 'hrst šťovíku', '2 lžíce smetany', 'sůl'],
        ['Šťovík nakrájejte na nudličky a nechte na másle zavadnout.', 'Vlijte rozšlehaná vejce se smetanou.', 'Pomalu míchejte, dokud se nesrazí. Osolte.']),
    ],
  },

  ostropestrec: {
    jakTrhat: 'Semena sklízejte, až hlavy zbělají chmýřím. Pozor na ostny, vezměte si rukavice.',
    vZime: 'Celá semena vydrží rok. Melte je až těsně před použitím.',
    upozorneni:
      'Ostropestřec není lék na játra. Pokud berete léky (hlavně na cukrovku nebo na ředění krve), máte alergii na astrovité rostliny (heřmánek, ambrozie) nebo jste těhotná či kojíte, poraďte se s lékařem.',
    recepty: [
      r(ZASOBA, 'Sklizeň semen', '20 minut + týden dosoušení', '1 sklenice', '3–4 hlavy',
        ['3–4 odkvetlé hlavy', 'papírový sáček', 'rukavice'],
        ['Hlavy ustřihněte, až se z nich začne sypat bílé chmýří.', 'Dejte je do papírového sáčku a nechte týden dosušit.', 'Vyklepejte semena, odfoukněte chmýří a uložte do sklenice.']),
      r(JIDLO, 'Mletá semena do jogurtu', '2 minuty', '1 porce', '1 lžička semen',
        ['1 lžička semen ostropestřce', '1 jogurt nebo miska kaše', 'ovoce'],
        ['Semena umelte v mlýnku na kávu nebo rozdrťte v hmoždíři.', 'Hned je vmíchejte do jogurtu nebo kaše.', 'Chutnají oříškově, trochu hořce.'],
        'Účinné látky se rozpouštějí v tuku víc než ve vodě, proto se hodí do jogurtu.'),
      r(PITI, 'Čaj ze semen', '25 minut', '1 hrnek', '1 lžička semen',
        ['1 lžička drcených semen (asi 3 g)', '250 ml vody'],
        ['Semena rozdrťte těsně před vařením.', 'Zalijte vodou a vařte na mírném ohni 5–10 minut.', 'Nechte 15 minut odstát, sceďte a pijte během dne.']),
    ],
  },

  cola: {
    jakTrhat: 'Ustřihněte jednu mladou větvičku z kraje keříku.',
    vZime: 'Keřík přezimuje venku, na jaře znovu obrazí.',
    upozorneni:
      'Pelyněk colový je druh brotanu a obsahuje trochu thujonu. Jedna větvička do džbánu je dost. Ne v těhotenství a ne každý den.',
    recepty: [
      r(PITI, 'Limonáda s vůní coly', '10 minut + 1 hodina v lednici', '1 litr', '1 větvička',
        ['1 větvička pelyňku colového', '1 citron', '2 lžíce třtinového cukru', '1 l perlivé vody', 'led'],
        ['Cukr rozpusťte v trošce horké vody a přidejte promnutou větvičku.', 'Přidejte citron na plátky a dolijte perlivou vodou.', 'Nechte hodinu v lednici a větvičku vyndejte.']),
      r(JIDLO, 'Pomeranče s pelyňkem colovým', '10 minut', '2 porce', 'pár lístků',
        ['2 pomeranče', 'pár lístků pelyňku colového', '1 lžička medu'],
        ['Pomeranče oloupejte a nakrájejte na kolečka.', 'Lístky nasekejte co nejjemněji.', 'Posypte jimi pomeranče a pokapejte medem. Stačí jen pár.']),
    ],
  },

  pelynek: {
    jakTrhat: 'Stříhejte horní část kvetoucích stonků v červenci a srpnu.',
    vZime: 'Usušená nať vydrží rok, tinktura několik let.',
    upozorneni:
      'Pelyněk obsahuje thujon, ve větším množství jed. Tinkturu berte nejvýš 2 týdny a neberte víc, než je napsáno. Ne pro děti a mladistvé do 18 let, těhotné, kojící, lidi s epilepsií, nemocnými játry nebo žaludečními vředy. Když potíže trvají, zajděte k lékaři.',
    recepty: [
      r(LEKARNA, 'Pelyňková tinktura na trávení', '15 minut + 2 týdny louhování', '1 lahvička', '2 stonky',
        ['20 g sušené pelyňkové natě (asi 2 kvetoucí stonky)', '100 ml alkoholu (60–70 %, třeba ovocná pálenka)', 'tmavá lahvička s kapátkem'],
        ['Nať nasekejte a dejte do sklenice. Zalijte alkoholem (poměr 1 : 5).', 'Nechte 2 týdny ve stínu a denně protřepejte.', 'Sceďte přes plátno do lahvičky a popište ji.', 'Dávka: 10–20 kapek do sklenice vody 15 minut před jídlem, nejvýš 3× denně.'],
        'Tradičně se užívá při nechutenství a pocitu těžkého žaludku. Je hodně hořká, to je její účel.'),
      r(ZAHRADA, 'Pelyňkový výluh proti mšicím a housenkám', '10 minut + den louhování', '1 konev', '3 hrsti natě',
        ['3 hrsti čerstvé pelyňkové natě', '3 l vody', 'postřikovač'],
        ['Nať nasekejte a zalijte studenou vodou.', 'Nechte den louhovat a sceďte.', 'Řeďte 1 : 3 a postříkejte zelí nebo rybíz. Odpuzuje housenky běláska a mšice.'],
        'Nestříkejte na zeleninu těsně před sklizní, byla by hořká.'),
    ],
  },

  brotan: {
    jakTrhat: 'Stříhejte mladé větvičky z kraje keře, klidně celé léto.',
    vZime: 'Usušené větvičky voní citronem a kafrem celý rok.',
    upozorneni: 'Brotan obsahuje thujon. Nejezte ho a čaj z něj nepijte, používejte ho jen v domácnosti a na zahradě.',
    recepty: [
      r(DOMOV, 'Sáček proti molům', '10 minut + týden sušení', '3 sáčky', '6 větviček',
        ['6 větviček brotanu', 'hrst levandule nebo santolíny (nemusí být)', '3 plátěné sáčky'],
        ['Větvičky usušte ve stínu.', 'Rozdrobte je, smíchejte s levandulí a naplňte sáčky.', 'Dejte do skříně ke svetrům. Francouzsky se mu říká garde-robe, strážce šatníku.']),
      r(ZAHRADA, 'Větvičky proti běláskovi', '5 minut', '1 záhon', '10 větviček',
        ['10 větviček brotanu'],
        ['Ustřihněte větvičky a promněte je, ať voní.', 'Rozložte je mezi hlávky zelí nebo kedlubny.', 'Každý týden je vyměňte za čerstvé. Silná vůně mate motýly, kteří hledají místo pro vajíčka.']),
    ],
  },

  // ───────────── Truhlík 6: Kvetoucí kuchyňské bylinky ─────────────

  materidouska: {
    jakTrhat: 'Stříhejte kvetoucí vršky nůžkami, kořeny nechte v zemi.',
    vZime: 'Sušená v čaji voní skoro jako čerstvá.',
    recepty: [
      r(PITI, 'Mateřídouškový čaj na kašel', '10 minut', '1 hrnek', 'hrst vršků',
        ['hrst kvetoucích vršků (nebo 1 lžička sušené)', '250 ml vody', 'med'],
        ['Mateřídoušku zalijte vroucí vodou a přikryjte.', 'Po 10 minutách sceďte.', 'Osladte medem, až čaj trochu vychladne. Pijte 2–3× denně.']),
      r(ZASOBA, 'Mateřídouškový sirup', '20 minut + den louhování', '500 ml', '3 hrsti',
        ['3 hrsti kvetoucích vršků', '500 ml vody', '400 g cukru', '1 citron'],
        ['Vodu s cukrem a citronem povařte.', 'Odstavte, přidejte mateřídoušku a nechte den louhovat.', 'Sceďte a slijte do čistých lahví. Lžička do čaje nebo na palačinky.']),
    ],
  },

  materidouskac: {
    recepty: [
      r(JIDLO, 'Pstruh s citronovou mateřídouškou', '30 minut', '2 porce', '6 snítek',
        ['2 pstruzi', '6 snítek citronové mateřídoušky', '1 citron', '2 lžíce másla', 'sůl'],
        ['Rybu osolte a do břicha vložte snítky a plátky citronu.', 'Potřete máslem a zabalte do pečicího papíru.', 'Pečte 20 minut na 200 °C.']),
    ],
  },

  oregano: {
    jakTrhat: 'Ustřihněte horní třetinu stonku, nejlépe než rozkvete.',
    vZime: 'Sušené je aromatičtější než čerstvé, dejte ho třetinu.',
    recepty: [
      r(JIDLO, 'Rychlá rajčatová omáčka s oreganem', '25 minut', '4 porce', '3 stonky',
        ['1 plechovka loupaných rajčat', '1 cibule', '2 stroužky česneku', '3 stonky oregana', '2 lžíce olivového oleje', 'sůl, špetka cukru'],
        ['Cibuli a česnek osmahněte na oleji.', 'Přidejte rajčata a otrhané oregano.', 'Vařte 15 minut a dochuťte solí a cukrem. Hodí se na těstoviny i pizzu.']),
      r(JIDLO, 'Řecký salát', '15 minut', '2 porce', '2 stonky',
        ['2 rajčata', '1 okurka', '1 paprika', '1/2 červené cibule', '100 g fety', 'olivy', '2 stonky oregana', 'olivový olej'],
        ['Zeleninu nakrájejte na větší kusy.', 'Navrch dejte celý plátek fety a olivy.', 'Pokapejte olejem a posypte otrhaným oreganem.']),
      r(JIDLO, 'Zapečená feta s oreganem', '20 minut', '2 porce', '2 stonky',
        ['1 balení fety', 'hrst cherry rajčat', '2 stonky oregana', '1 lžíce medu', 'olivový olej'],
        ['Fetu dejte do zapékací misky a obložte rajčaty.', 'Pokapejte olejem a medem, posypte oreganem.', 'Pečte 15 minut na 200 °C. Podávejte s chlebem.']),
      r(ZASOBA, 'Sušené oregano', '5 minut + 2 týdny sušení', '1 sklenička', 'svazek',
        ['svazek oregana těsně před květem', 'provázek'],
        ['Stonky svažte a zavěste hlavou dolů na suché, stinné místo.', 'Po 2 týdnech lístky sdrhněte.', 'Uložte do skleničky. Vůni pustí, až je promnete v prstech.']),
    ],
  },

  fenykl: {
    jakTrhat: 'Ustřihněte jemnou nať z postranní větvičky.',
    vZime: 'Nať zamrazte, semínka nechte uschnout do čaje.',
    recepty: [
      r(JIDLO, 'Pečená ryba na fenyklové nati', '25 minut', '2 porce', 'velká hrst natě',
        ['2 filety bílé ryby', 'velká hrst fenyklové natě', '1 citron', 'olivový olej', 'sůl'],
        ['Na plech rozložte nať jako polštář.', 'Navrch dejte osolenou rybu, plátky citronu a pokapejte olejem.', 'Pečte 15 minut na 200 °C.']),
      r(JIDLO, 'Jablečný salát s fenyklem', '10 minut', '2 porce', 'hrst natě',
        ['2 kyselá jablka', '1/4 hlávky zelí', 'hrst fenyklové natě', '2 lžíce jogurtu', '1 lžička hořčice', 'sůl'],
        ['Jablka a zelí nakrájejte na tenké nudličky.', 'Promíchejte s jogurtem, hořčicí a solí.', 'Posypte nasekanou natí.']),
      r(PITI, 'Fenyklový čaj ze semínek', '15 minut', '1 hrnek', '1 lžička semínek',
        ['1 lžička fenyklových semínek', '250 ml vody'],
        ['Semínka těsně před použitím rozdrťte.', 'Zalijte vroucí vodou a nechte 10 minut přikryté.', 'Sceďte. Pomáhá při nadýmání po jídle.'],
        'Malým dětem a v těhotenství ho dávejte jen po poradě s lékařem.'),
    ],
  },

  kopr: {
    jakTrhat: 'Ustřihněte jemné postranní lístky, hlavní stonek nechte.',
    vZime: 'Z mrazáku chutná skoro jako čerstvý.',
    recepty: [
      r(JIDLO, 'Koprová omáčka', '30 minut', '4 porce', 'velká hrst',
        ['500 ml mléka', '200 ml smetany', '2 lžíce másla', '2 lžíce hladké mouky', 'velká hrst kopru', '1 lžíce octa', 'cukr, sůl'],
        ['Na másle udělejte světlou jíšku a zalijte mlékem.', 'Za stálého míchání vařte 15 minut, přidejte smetanu.', 'Vmíchejte nasekaný kopr a dochuťte octem, cukrem a solí. Podávejte s vejcem a brambory.']),
      r(JIDLO, 'Okurkový salát s koprem', '10 minut', '4 porce', 'hrst',
        ['2 okurky', 'hrst kopru', '3 lžíce zakysané smetany', '1 lžíce octa', 'sůl, pepř'],
        ['Okurky nakrájejte na tenká kolečka a osolte.', 'Po 10 minutách slijte vodu.', 'Promíchejte se smetanou, octem a koprem.']),
      r(JIDLO, 'Tzatziki', '15 minut', '4 porce', 'malá hrst',
        ['400 g řeckého jogurtu', '1 okurka', '2 stroužky česneku', 'malá hrst kopru', '1 lžíce olivového oleje', 'sůl'],
        ['Okurku nastrouhejte nahrubo a vymačkejte z ní vodu.', 'Smíchejte s jogurtem, česnekem, olejem a koprem.', 'Osolte a nechte chvíli odležet.']),
      r(ZASOBA, 'Koprové okurky na rychlo', '20 minut + 2 dny', '1 velká sklenice', '3 okolíky',
        ['1 kg nakládaček', '3 okolíky kopru i s natí', '3 stroužky česneku', '1 l vody', '1 lžíce soli', '100 ml octa', '1 lžíce cukru'],
        ['Okurky naskládejte do sklenice s koprem a česnekem.', 'Vodu povařte se solí, cukrem a octem a vychladlou nalijte na okurky.', 'Zavřete a nechte 2 dny v lednici. Vydrží 2 týdny.']),
    ],
  },

  pazitka: {
    jakTrhat: 'Stříhejte 3 cm nad zemí, za pár týdnů doroste.',
    vZime: 'Mraženou sypte rovnou na jídlo, sušená skoro nechutná.',
    recepty: [
      r(JIDLO, 'Chleba s máslem a pažitkou', '5 minut', '2 porce', 'hrst',
        ['2 krajíce čerstvého chleba', 'máslo', 'hrst pažitky', 'sůl'],
        ['Chleba namažte silnou vrstvou másla.', 'Hustě posypte nastříhanou pažitkou.', 'Lehce osolte. Nic lepšího není.']),
      r(JIDLO, 'Vajíčková pomazánka', '15 minut', '4 porce', 'hrst',
        ['4 vejce natvrdo', '2 lžíce majonézy nebo tvarohu', '1 lžička hořčice', 'hrst pažitky', 'sůl, pepř'],
        ['Vejce nastrouhejte nadrobno.', 'Smíchejte s majonézou a hořčicí.', 'Vmíchejte nastříhanou pažitku a dochuťte.']),
      r(JIDLO, 'Pažitkové máslo', '10 minut', '1 váleček', 'hrst',
        ['125 g změklého másla', 'hrst pažitky', 'špetka soli'],
        ['Pažitku nastříhejte nadrobno.', 'Vmíchejte do másla se solí.', 'Zabalte do papíru do válečku a dejte ztuhnout. Plátek dejte na brambory nebo steak.']),
      r(ZASOBA, 'Ocet z pažitkových květů', '5 minut + 2 týdny', '250 ml', '15 květů',
        ['15 fialových květů pažitky', '250 ml bílého vinného octa'],
        ['Květy propláchněte a dejte do čisté sklenice.', 'Zalijte octem a nechte 2 týdny ve stínu.', 'Ocet zrůžoví a jemně voní cibulkou. Sceďte a dávejte do salátů.']),
    ],
  },
};

// Jedna sada v daném jazyce. Druh receptu se bere vždy z české sady.
function sadaVJazyce(klic, en) {
  const cs = RECEPTY[klic];
  if (!cs || !en) return cs;
  const tr = RECEPTY_EN[klic];
  return {
    ...tr,
    recepty: cs.recepty.map((rc, i) => ({ ...tr.recepty[i], druh: rc.druh })),
  };
}

// Sloučí sady podle klíčů bylinky. První sada s radami ke sklizni vyhrává.
// Každý recept dostane `druhText` (popisek druhu) a sada `stitek` (krátký popisek na sáček).
export function sadaBylinky(klice, en = false) {
  const seznam = (Array.isArray(klice) ? klice : [klice]).map((k) => sadaVJazyce(k, en)).filter(Boolean);
  if (!seznam.length) return null;
  const s = seznam.find((x) => x.jakTrhat) || {};
  const recepty = seznam.flatMap((x) => x.recepty).map((rc) => ({ ...rc, druhText: en ? DRUH_EN[rc.druh] : rc.druh }));
  return {
    jakTrhat: s.jakTrhat,
    vZime: s.vZime,
    upozorneni: seznam.find((x) => x.upozorneni)?.upozorneni,
    stitek: (en ? POUZITI_EN : POUZITI)[recepty[0].druh],
    recepty,
  };
}

export const POCET_RECEPTU = Object.values(RECEPTY).reduce((n, s) => n + s.recepty.length, 0);
