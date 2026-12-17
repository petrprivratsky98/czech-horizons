'use client';

// Bylinková zahrádka, verze Sáčky. Celá stránka (bez hlavičky a patičky webu) v jednom souboru.

import { createContext, useContext, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { POCET_RECEPTU, sadaBylinky } from './recepty-zahradka';
import { TEXTY } from './texty-zahradka';
import { qrSvg } from './cedulky/qr';
import NavodSekce from '@/app/components/NavodSekce/NavodSekce';

export function ZahradkaSacky({ akce = [], en = false }) {
  return (
    <Jazyk.Provider value={en ? TEXTY.en : TEXTY.cs}>
      <style dangerouslySetInnerHTML={{ __html: STYLY }} />
      <Zahradka akce={akce} />
    </Jazyk.Provider>
  );
}

// Texty v aktuálním jazyce (cs/en), viz texty-zahradka.js.
const Jazyk = createContext(TEXTY.cs);
const useT = () => useContext(Jazyk);
const jmenoBylinky = (T, b) => T.bylinky[b.id] || b.nazev;

// Měření v Google Analytics (jen když je gtag načtený). Data jdou do závěrečné zprávy projektu.
function zmer(udalost, parametry) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') window.gtag('event', udalost, parametry);
}

// ===== Stránka a její texty =====

// QR platba: pro libovolnou částku přepište tady QR_30_KC na QR_BEZ_CASTKY.
const dejQr = () => QR_BEZ_CASTKY;


// Celá stránka zahrádky bez hlavičky, log a patičky, ty už web má.
function Zahradka({ akce }) {
  const T = useT();
  const QR = dejQr();
  return (
    <div className="zh-stranka">
      <Sacky />

      <section className="zh-sirka zh-navod">
        <h2 className="zh-nadpis">
          {T.navod.nadpis1} <i className="zh-zelena">{T.navod.nadpis2}</i>
        </h2>
        <div className="zh-skladacka">
          {PRAVIDLA.map((p, i) => (
            <div key={p.nazev}>
              {p.obrazek}
              <h3>{T.pravidla[i][0]}</h3>
              <p>{T.pravidla[i][1]}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="kde" className="zh-kde">
        <div className="zh-sirka zh-dvaSloupce zh-naStred">
          <div className="zh-mapa">
            <iframe
              src="https://frame.mapy.cz/zakladni?x=14.371722&y=50.104083&z=17&source=coor&id=14.371722%2C50.104083"
              title={T.kde.mapaTitulek}
              loading="lazy"
            />
          </div>
          <div>
            <h2 className="zh-nadpis">
              {T.kde.nadpis1}
              <br />
              <i>{T.kde.nadpis2}</i>
            </h2>
            <p className="zh-adresa">{T.kde.adresa}</p>
            <p className="zh-gps">50°06′14.7″N, 14°22′18.2″E</p>
            <div className="zh-tlacitka">
              <a
                href="https://mapy.cz/zakladni?x=14.371722&y=50.104083&z=17"
                target="_blank"
                rel="noreferrer"
                className="zh-tlacitko"
              >
                {T.kde.mapy}
              </a>
              <a
                href="https://www.google.com/maps?q=50.104083,14.371722"
                target="_blank"
                rel="noreferrer"
                className="zh-tlacitkoObrys"
              >
                Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="zh-sirka zh-proc">
        <h2 className="zh-nadpis">
          {T.proc.nadpis1}
          <br />
          <i className="zh-zelena">{T.proc.nadpis2}</i>
        </h2>
        <div className="zh-duvody">
          {T.duvody.map(([nazev, text]) => (
            <div key={nazev}>
              <h3 className="zh-mensiNadpis">{nazev}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="stavba" className="zh-sirka zh-stavba zh-dvaSloupce">
        <div className="zh-stavbaText">
          <h2 className="zh-nadpis">
            {T.stavba.nadpis1} <i className="zh-zelena">{T.stavba.nadpis2}</i>
          </h2>
          <p className="zh-stavbaPerex">{T.stavba.perex}</p>
          <div className="zh-sazenice">
            <h3>{T.stavba.sazenice}</h3>
            {T.stavba.dodavatele.map(([kdo, co]) => (
              <p key={kdo}>
                <strong>{kdo}</strong>
                {co}
              </p>
            ))}
          </div>
        </div>
        <div>
          {VRSTVY.map((v, i) => (
            <div key={v.nazev} className="zh-vrstva">
              {v.obrazek}
              <div>
                <h3>{T.vrstvy[i][0]}</h3>
                <p>{T.vrstvy[i][1]}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <NavodSekce lang={T.en ? 'en' : 'cs'} />

      <section id="pomoc" className="zh-pomoc">
        <div className="zh-sirka">
          <h2 className="zh-nadpis">
            {T.pomoc.nadpis1} <i>{T.pomoc.nadpis2}</i>
          </h2>
          <div className="zh-pomocRadek">
            <Formular />
            <div className="zh-uctenkaObal">
              <div className="zh-uctenka">
                <h3 className="zh-mensiNadpis">{T.pomoc.naCo}</h3>
                <ul>
                  {T.pomoc.prispevek.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <p className="zh-celkem">
                  <span>{T.pomoc.celkem}</span>
                  <span>{T.pomoc.kolikChcete}</span>
                </p>
                <svg
                  viewBox={`0 0 ${QR.velikost} ${QR.velikost}`}
                  role="img"
                  aria-label={T.pomoc.qr}
                  shapeRendering="crispEdges"
                  className="zh-qr"
                >
                  <path d={QR.cesta} fill="#0f2420" />
                </svg>
                <p className="zh-ucet">
                  {T.pomoc.ucet}
                  <strong>2002976495 / 2010</strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {akce.length > 0 && <Akce akce={akce} />}

      <section className="zh-eu">
        <div className="zh-sirka">
          <p>
            {T.eu.pred} <strong>Czech Horizons z. s.</strong> {T.eu.za} <strong>{T.eu.program}</strong>.
          </p>
          <div className="zh-loga">
            {LOGA.map(([src, , w, h], i) => (
              <Image key={src} src={src} alt={T.eu.loga[i]} width={w} height={h} style={{ height: h, width: 'auto' }} />
            ))}
          </div>
          <p className="zh-euText">{T.eu.disclaimer}</p>
        </div>
      </section>
    </div>
  );
}

// ===== Akce a loga =====

const LOGA = [
  ['/logoeu.png', 'Evropská unie', 160, 52],
  ['/logoesc.png', 'Evropský sbor solidarity', 180, 60],
  ['/logodzs.png', 'DZS', 200, 48],
  ['/czulogo.png', 'Česká zemědělská univerzita', 160, 44],
  ['/logopraha6.png', 'Praha 6', 120, 44],
];

function Akce({ akce }) {
  const T = useT();
  const ted = new Date();
  return (
    <section className="zh-sirka zh-akce">
      <h2 className="zh-nadpis">
        {T.akce.nadpis1} <i className="zh-zelena">{T.akce.nadpis2}</i>
      </h2>
      <ul className="zh-akceSeznam">
        {akce.map((a) => {
          const d = a.datum ? new Date(a.datum) : null;
          return (
            <li key={a._id}>
              <span className="zh-akceDatum">
                {d ? d.toLocaleDateString(T.datum, { day: 'numeric', month: 'long', year: 'numeric' }) : ''}
              </span>
              <span>
                <strong>{(T.en && a.nazev_en) || a.nazev}</strong>
                {a.misto && <span className="zh-akceMisto">{a.misto}</span>}
              </span>
              <span className="zh-akceStav">{d && d < ted ? T.akce.probehlo : T.akce.chystame}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

// ===== Úvod, výběr sáčků a recepty =====

// Šest sáčků v úvodu: id bylinky, natočení ve stupních, posun dolů v pixelech.
const VEJIR = [
  ['levandule', -9, 34],
  ['libecek', 5, 8],
  ['klasnata', -4, 26],
  ['pazitka', 4, 0],
  ['ostropestrec', -6, 22],
  ['rozmaryn', 8, 36],
];

const najdi = (id) => BYLINKY.find((b) => b.id === id);

// Úvod a výběr sáčků sdílí jeden stav, proto jsou spolu v jedné komponentě.
function Sacky() {
  const T = useT();
  const [vybrana, setVybrana] = useState('levandule');
  const [cisloReceptu, setCisloReceptu] = useState(0);
  const sekce = useRef(null);
  const zasuvka = useRef(null);

  const bylinka = najdi(vybrana);
  const truhlik = TRUHLIKY[bylinka.truhlik - 1];
  const sada = sadaBylinky(bylinka.recepty, T.en);
  const recept = sada?.recepty[cisloReceptu];

  // Vybraná bylinka jde do adresy (?bylinka=…), takže se dá sdílet a QR cedulky u truhlíků vedou rovnou na ni.
  function vyber(id, recept = 0, zdroj = 'klik') {
    setVybrana(id);
    setCisloReceptu(recept);
    const url = new URL(window.location.href);
    url.searchParams.set('bylinka', id);
    window.history.replaceState(null, '', url);
    zmer('zahrada_sacek', { bylinka: id, zdroj });
  }

  function vyberRecept(i) {
    setCisloReceptu(i);
    zmer('zahrada_recept', { bylinka: vybrana, recept: sada.recepty[i].nazev });
  }

  // Příchod z odkazu nebo z QR cedulky: otevřeme rovnou daný sáček.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('bylinka');
    if (!id || !najdi(id)) return;
    const zQr = params.get('utm_medium') === 'qr';
    // Až po prvním vykreslení, aby se serverové HTML shodovalo s klientem.
    const t = setTimeout(() => {
      setVybrana(id);
      setCisloReceptu(0);
      zmer('zahrada_sacek', { bylinka: id, zdroj: zQr ? 'qr' : 'odkaz' });
      if (zQr) zmer('zahrada_qr', { bylinka: id });
      sekce.current?.scrollIntoView({ block: 'start' });
    }, 50);
    return () => clearTimeout(t);
  }, []);

  function vytahniZUvodu(id) {
    vyber(id, 0, 'uvod');
    sekce.current?.scrollIntoView({ block: 'start' });
  }

  function vylosuj() {
    const moznosti = BYLINKY.filter((b) => b.recepty && b.id !== vybrana);
    const b = moznosti[Math.floor(Math.random() * moznosti.length)];
    vyber(b.id, Math.floor(Math.random() * sadaBylinky(b.recepty).recepty.length), 'los');
  }

  // Na mobilu je zásuvka širší než displej, vybraný sáček proto posuneme do záběru.
  useEffect(() => {
    const el = zasuvka.current;
    const aktivni = el?.querySelector('[aria-pressed="true"]');
    if (aktivni && el.scrollWidth > el.clientWidth) el.scrollLeft = aktivni.offsetLeft - 80;
  }, [vybrana]);

  return (
    <>
      <section className="zh-uvod">
        <div className="zh-sirka">
          <h1 className="zh-titul">
            {T.uvod.titul1}
            <br />
            <i>{T.uvod.titul2}</i>
          </h1>
          <div className="zh-uvodRadek">
            <p className="zh-perex">{T.uvod.perex(POCET_RECEPTU)}</p>
            <div className="zh-tlacitka">
              <a href="#sacky" className="zh-tlacitko">
                {T.uvod.vytahnout}
              </a>
              <a href="#kde" className="zh-tlacitkoObrys">
                {T.uvod.kde}
              </a>
            </div>
          </div>
          <div className="zh-vejir">
            {VEJIR.map(([id, uhel, posun]) => (
              <button
                key={id}
                type="button"
                aria-label={T.uvod.otevritSacek(jmenoBylinky(T, najdi(id)))}
                onClick={() => vytahniZUvodu(id)}
                style={{ '--uhel': `${uhel}deg`, '--posun': `${posun}px` }}
              >
                <Sacek bylinka={najdi(id)} />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="sacky" ref={sekce} className="zh-vyber">
        <div className="zh-sirka">
          <div className="zh-vyberHlava">
            <h2 className="zh-nadpis">{T.truhliky[truhlik.cislo - 1]}</h2>
            <button type="button" className="zh-tlacitkoZlute" onClick={vylosuj}>
              {T.vyber.vylosovat}
            </button>
          </div>

          <div className="zh-truhliky">
            {TRUHLIKY.map((t) => (
              <button
                key={t.cislo}
                type="button"
                aria-pressed={t.cislo === bylinka.truhlik}
                onClick={() => vyber(BYLINKY.find((b) => b.truhlik === t.cislo).id)}
                style={{ background: t.barvy.podklad, color: t.barvy.text }}
              >
                {T.truhliky[t.cislo - 1]}
              </button>
            ))}
          </div>

          <div className="zh-zasuvka" ref={zasuvka}>
            <div className="zh-zasuvkaRada">
              {BYLINKY.filter((b) => b.truhlik === bylinka.truhlik).map((b) => (
                <button
                  key={b.id}
                  type="button"
                  aria-label={jmenoBylinky(T, b)}
                  aria-pressed={b.id === vybrana}
                  onClick={() => vyber(b.id)}
                >
                  <Sacek bylinka={b} />
                </button>
              ))}
            </div>
          </div>

          <div className="zh-detail">
            <div className="zh-detailSacek">
              <Sacek bylinka={bylinka} />
            </div>

            <div className="zh-list">
              <div className="zh-listSvar" />
              <div className="zh-listObsah">
                {recept && (
                  <>
                    <dl className="zh-rady">
                      <div>
                        <dt>{T.vyber.kolik}</dt>
                        <dd>{recept.kolik}</dd>
                      </div>
                      <div>
                        <dt>{T.vyber.jak}</dt>
                        <dd>{sada.jakTrhat}</dd>
                      </div>
                      <div>
                        <dt>{T.vyber.zima}</dt>
                        <dd>{sada.vZime}</dd>
                      </div>
                    </dl>

                    {sada.upozorneni && <p className="zh-pozor">{sada.upozorneni}</p>}

                    {sada.recepty.length > 1 && (
                      <div className="zh-prepinac">
                        {sada.recepty.map((r, i) => (
                          <button
                            key={r.nazev}
                            type="button"
                            aria-pressed={i === cisloReceptu}
                            onClick={() => vyberRecept(i)}
                          >
                            {r.druhText}: {r.nazev}
                          </button>
                        ))}
                      </div>
                    )}

                    <h3 className="zh-receptNazev">{recept.nazev}</h3>
                    <p className="zh-receptCas">
                      {recept.cas}, {recept.porce}
                    </p>
                    <div className="zh-receptTelo">
                      <ul>
                        {recept.suroviny.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                      <ol>
                        {recept.postup.map((x) => (
                          <li key={x}>
                            <span>{x}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                    {recept.tip && <p className="zh-tip">{recept.tip}</p>}
                  </>
                )}
                <p className="zh-upozorneni">{T.vyber.upozorneni}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// ===== Formulář =====

const EMAIL = 'info@czechhorizons.eu';

// Odešle zprávu stejnou službou jako zbytek webu. Vrací true, když se povedlo.
async function odesli({ jmeno, email, zprava }, predmet) {
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ _subject: predmet(jmeno), jmeno, email, zprava }),
    });
    const data = await res.json();
    return data.success === true || data.success === 'true';
  } catch {
    return false;
  }
}

function Formular() {
  const T = useT();
  const F = T.formular;
  const [stav, setStav] = useState('ceka');

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setStav('odesila');
    const ok = await odesli(Object.fromEntries(new FormData(form)), F.predmet);
    if (ok) zmer('zahrada_zprava', {});
    setStav(ok ? 'hotovo' : 'chyba');
    if (ok) form.reset();
  }

  return (
    <form className="zh-pohled" onSubmit={onSubmit}>
      <div className="zh-pohledStrana">
        <h3 className="zh-mensiNadpis">{F.nadpis}</h3>
        <p>{F.perex}</p>
        <label className="zh-pole">
          {F.zprava}
          <textarea name="zprava" rows={8} required />
        </label>
      </div>
      <div className="zh-pohledStrana">
        <svg viewBox="0 0 100 120" aria-hidden="true" className="zh-znamka">
          <path d="M0 0h100v120H0z" fill="#4a9b4e" />
          <path d="M6 6h88v108H6z" fill="#f2b63a" />
          <KresbaBylinky
            kresba="mata"
            sirkaStonku={3}
            transform="translate(16 12) scale(.56)"
            barvy={{ stonek: '#1a3d3a', listSvetly: '#8cbc89', listTmavy: '#4a9b4e' }}
          />
          <path
            d="M0 0h100v120H0z"
            fill="none"
            stroke="#f7f2e8"
            strokeWidth="5"
            strokeDasharray="1 9"
            strokeLinecap="round"
          />
        </svg>
        <label className="zh-pole">
          {F.jmeno}
          <input type="text" name="jmeno" autoComplete="name" required />
        </label>
        <label className="zh-pole">
          {F.email}
          <input type="email" name="email" autoComplete="email" required />
        </label>
        <button type="submit" className="zh-tlacitko" disabled={stav === 'odesila'}>
          {stav === 'odesila' ? F.odesilam : F.odeslat}
        </button>
        {stav === 'hotovo' && <p role="status">{F.hotovo}</p>}
        {stav === 'chyba' && (
          <p role="alert">
            {F.chyba} <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
        )}
      </div>
    </form>
  );
}

// ===== Cedulky k truhlíkům (tisk) =====

// Adresa, na kterou vede QR kód na cedulce. utm parametry odliší v Analytics návštěvy od truhlíků.
const adresaCedulky = (id) =>
  `https://www.czechhorizons.eu/lokalni/bylinkova-zahrada?bylinka=${id}&utm_source=cedulka&utm_medium=qr`;

// Tisková stránka s cedulkou pro každou bylinu: barva truhlíku, kresba, jméno a QR kód na její sáček.
export function Cedulky() {
  return (
    <div className="ced-stranka">
      <style dangerouslySetInnerHTML={{ __html: STYLY_CEDULKY }} />
      <div className="ced-hlava">
        <h1>Cedulky k truhlíkům</h1>
        <p>
          {BYLINKY.length} cedulek, 9 na stránku A4. Tiskněte bez okrajů navíc a v měřítku 100 %, pak zalaminujte.
          Před tiskem všech zkuste jeden QR kód naskenovat mobilem.
        </p>
        <button type="button" onClick={() => window.print()}>
          Vytisknout
        </button>
      </div>
      <div className="ced-mrizka">
        {BYLINKY.map((b) => {
          const { barvy } = TRUHLIKY[b.truhlik - 1];
          const qr = qrSvg(adresaCedulky(b.id));
          return (
            <div key={b.id} className="ced-karta">
              <div className="ced-pruh" style={{ background: barvy.podklad, color: barvy.text }}>
                <span>Truhlík {b.truhlik}</span>
                <span>{TEXTY.cs.truhliky[b.truhlik - 1]}</span>
              </div>
              <div className="ced-telo">
                <div className="ced-jmeno">
                  <Bylinka
                    className="ced-kresba"
                    kresba={b.kresba}
                    barvy={{ ...barvy, kvet: b.kvete ? barvy.kvet : null, stred: '#a9531a' }}
                  />
                  <div>
                    <strong>{b.nazev}</strong>
                    <em>{b.latinsky}</em>
                    <span>{TEXTY.en.bylinky[b.id]}</span>
                  </div>
                </div>
                <svg viewBox={`-2 -2 ${qr.velikost + 4} ${qr.velikost + 4}`} className="ced-qr" shapeRendering="crispEdges">
                  <rect x="-2" y="-2" width={qr.velikost + 4} height={qr.velikost + 4} fill="#fff" />
                  <path d={qr.cesta} fill="#0f2420" />
                </svg>
                <p className="ced-vyzva">
                  Naskenujte: recepty a návody
                  <br />
                  <span>Scan for recipes</span>
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const STYLY_CEDULKY = `
.ced-stranka { font-family: var(--font-poppins), Poppins, sans-serif; color: #0f2420; background: #ebe2cf; min-height: 100vh; padding: 32px 16px; }
.ced-hlava { max-width: 210mm; margin: 0 auto 24px; }
.ced-hlava h1 { font-size: 32px; font-weight: 800; letter-spacing: -0.03em; }
.ced-hlava p { margin: 8px 0 16px; max-width: 60ch; line-height: 1.5; }
.ced-hlava button { min-height: 48px; padding: 0 24px; border: 0; border-radius: 100px; background: #0f2420; color: #f7f2e8; font: inherit; font-weight: 700; cursor: pointer; }
.ced-mrizka { display: grid; grid-template-columns: repeat(3, 63mm); gap: 4mm; justify-content: center; }
.ced-karta { width: 63mm; height: 88mm; display: flex; flex-direction: column; overflow: hidden; border-radius: 3mm; background: #f7f2e8; break-inside: avoid; outline: 0.2mm dashed #adb6ae; outline-offset: 1mm; }
.ced-pruh { display: flex; justify-content: space-between; gap: 2mm; padding: 2.2mm 3mm; font-size: 7.5pt; font-weight: 700; }
.ced-pruh span:last-child { text-align: right; font-weight: 500; }
.ced-telo { flex: 1; display: flex; flex-direction: column; align-items: center; padding: 3mm 4mm 3.5mm; }
.ced-jmeno { display: flex; align-items: center; gap: 2.5mm; width: 100%; min-height: 16mm; }
.ced-kresba { width: 12mm; height: 16mm; flex: none; }
.ced-jmeno strong { display: block; font-size: 12.5pt; font-weight: 800; letter-spacing: -0.02em; line-height: 1.05; }
.ced-jmeno em { display: block; margin-top: 0.8mm; font-size: 7pt; font-weight: 300; }
.ced-jmeno span { display: block; font-size: 7pt; font-weight: 500; opacity: 0.75; }
.ced-qr { width: 40mm; height: 40mm; margin-top: auto; }
.ced-vyzva { margin-top: 2mm; font-size: 8pt; font-weight: 700; text-align: center; line-height: 1.25; }
.ced-vyzva span { font-weight: 400; }
@page { size: A4; margin: 10mm; }
@media print {
  .ced-stranka { background: none; padding: 0; }
  .ced-hlava { display: none; }
  .ced-mrizka { gap: 3mm; }
  .ced-karta { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
}
`;

// ===== Jeden sáček =====

// Jeden sáček. Všechno uvnitř se škáluje podle jeho šířky, takže stačí nastavit šířku rodiče.
function Sacek({ bylinka }) {
  const T = useT();
  const { barvy } = TRUHLIKY[bylinka.truhlik - 1];
  const sada = sadaBylinky(bylinka.recepty, T.en);
  return (
    <span className="zh-sacekObal">
      <span className="zh-sacek" style={{ '--podklad': barvy.podklad, '--text': barvy.text, '--slunce': barvy.slunce }}>
        <span className="zh-sacekSvar" />
        <span className="zh-sacekNazev">{jmenoBylinky(T, bylinka)}</span>
        <span className="zh-sacekObrazek">
          <span className="zh-sacekSlunce" />
          <Bylinka
            className="zh-sacekBylinka"
            kresba={bylinka.kresba}
            barvy={{ ...barvy, kvet: bylinka.kvete ? barvy.kvet : null, stred: '#a9531a' }}
          />
        </span>
        <span className="zh-sacekStitek">
          <span>
            {T.vyber.truhlik} {bylinka.truhlik}
          </span>
          <span>{sada?.stitek}</span>
        </span>
      </span>
    </span>
  );
}

// ===== Jedna bylinka =====

// Vrstvy jedné kresby. Používá se samostatně v <Bylinka> i uvnitř větších obrázků (pohlednice, známka).
function KresbaBylinky({ kresba, barvy, sirkaStonku = 2.6, ...rest }) {
  const k = KRESBY[kresba];
  return (
    <g {...rest}>
      <path d={k.stem} fill="none" stroke={barvy.stonek} strokeWidth={sirkaStonku} />
      <path d={k.a} fill={barvy.listSvetly} />
      <path d={k.b} fill={barvy.listTmavy} />
      {barvy.kvet && <path d={k.bloom} fill={barvy.kvet} />}
      {barvy.stred && <path d={k.core} fill={barvy.stred} />}
    </g>
  );
}

function Bylinka({ kresba, barvy, className }) {
  return (
    <svg viewBox="0 0 120 176" aria-hidden="true" className={className}>
      <KresbaBylinky kresba={kresba} barvy={barvy} />
    </svg>
  );
}

// ===== Bylinky, truhlíky a recepty =====

// Všechen obsah kuchařky na jednom místě. Když se něco změní v zahrádce, upravte jen tenhle soubor.

// Truhlíky a jejich barvy (z design systému Czech Horizons a odstínů odvozených z něj).
const TRUHLIKY = [
  {
    cislo: 1,
    nazev: 'Voňavé středomoří',
    barvy: {
      podklad: '#e8823d',
      text: '#0f2420',
      slunce: '#f2b63a',
      listSvetly: '#2f7a33',
      listTmavy: '#1a3d3a',
      stonek: '#1a3d3a',
      kvet: '#f7f2e8',
    },
  },
  {
    cislo: 2,
    nazev: 'Bylinky našich babiček',
    barvy: {
      podklad: '#8cbc89',
      text: '#0f2420',
      slunce: '#f7f2e8',
      listSvetly: '#2f7a33',
      listTmavy: '#1d6b5e',
      stonek: '#1a3d3a',
      kvet: '#e8823d',
    },
  },
  {
    cislo: 3,
    nazev: 'Svěží truhlík',
    barvy: {
      podklad: '#1d6b5e',
      text: '#f7f2e8',
      slunce: '#1a3d3a',
      listSvetly: '#8cbc89',
      listTmavy: '#4a9b4e',
      stonek: '#88b9ab',
      kvet: '#f2b63a',
    },
  },
  {
    cislo: 4,
    nazev: 'Bazalky a sladké listy',
    barvy: {
      podklad: '#f2b63a',
      text: '#0f2420',
      slunce: '#f7f2e8',
      listSvetly: '#4a9b4e',
      listTmavy: '#2f7a33',
      stonek: '#1d6b5e',
      kvet: '#e8823d',
    },
  },
  {
    cislo: 5,
    nazev: 'Bylinky našich předků',
    barvy: {
      podklad: '#ebe2cf',
      text: '#0f2420',
      slunce: '#e8823d',
      listSvetly: '#2f7a33',
      listTmavy: '#1a3d3a',
      stonek: '#1a3d3a',
      kvet: '#f2b63a',
    },
  },
  {
    cislo: 6,
    nazev: 'Kvetoucí kuchyňské bylinky',
    barvy: {
      podklad: '#a9531a',
      text: '#f7f2e8',
      slunce: '#1a3d3a',
      listSvetly: '#8cbc89',
      listTmavy: '#4a9b4e',
      stonek: '#88b9ab',
      kvet: '#f2b63a',
    },
  },
];

// Bylinky.
//   kresba:   která ilustrace ze souboru kresby.js se použije
//   recepty:  klíč (nebo pole klíčů) do RECEPTY v recepty-zahradka.js, null = bylinka je jen na koukání a přivonění
const BYLINKY = [
  {
    id: 'honeymelon',
    nazev: 'Šalvěj honey melon',
    latinsky: 'Salvia elegans',
    truhlik: 1,
    kresba: 'salvejk',
    kvete: true,
    recepty: 'honey',
  },
  {
    id: 'tricolor',
    nazev: 'Šalvěj tricolor',
    latinsky: "Salvia officinalis 'Tricolor'",
    truhlik: 1,
    kresba: 'salvej',
    kvete: false,
    recepty: 'salvej',
  },
  {
    id: 'salvej',
    nazev: 'Šalvěj lékařská',
    latinsky: 'Salvia officinalis',
    truhlik: 1,
    kresba: 'salvejk',
    kvete: true,
    recepty: 'salvej',
  },
  {
    id: 'tymian',
    nazev: 'Tymián',
    latinsky: 'Thymus vulgaris',
    truhlik: 1,
    kresba: 'tymian',
    kvete: true,
    recepty: 'tymian',
  },
  {
    id: 'rozmaryn',
    nazev: 'Rozmarýn',
    latinsky: 'Salvia rosmarinus',
    truhlik: 1,
    kresba: 'rozmaryn',
    kvete: false,
    recepty: 'rozmaryn',
  },
  {
    id: 'santolina',
    nazev: 'Santolína stříbrná',
    latinsky: 'Santolina chamaecyparissus',
    truhlik: 1,
    kresba: 'santolina',
    kvete: true,
    recepty: 'santolina',
  },
  {
    id: 'santolinar',
    nazev: 'Santolína rozmarýnová',
    latinsky: 'Santolina rosmarinifolia',
    truhlik: 1,
    kresba: 'santolina',
    kvete: true,
    recepty: 'santolina',
  },
  {
    id: 'netresk',
    nazev: 'Netřesk',
    latinsky: 'Sempervivum tectorum',
    truhlik: 1,
    kresba: 'netresk',
    kvete: false,
    recepty: 'netresk',
  },
  {
    id: 'yzop',
    nazev: 'Yzop lékařský',
    latinsky: 'Hyssopus officinalis',
    truhlik: 1,
    kresba: 'yzop',
    kvete: true,
    recepty: 'yzop',
  },
  {
    id: 'levandule',
    nazev: 'Levandule',
    latinsky: 'Lavandula angustifolia',
    truhlik: 1,
    kresba: 'levandule',
    kvete: true,
    recepty: 'levandule',
  },
  {
    id: 'levanduleo',
    nazev: 'Levandule na olej',
    latinsky: 'Lavandula × intermedia',
    truhlik: 1,
    kresba: 'levandule',
    kvete: true,
    recepty: 'levandin',
  },
  {
    id: 'petrzel',
    nazev: 'Petržel zahradní',
    latinsky: 'Petroselinum crispum',
    truhlik: 2,
    kresba: 'petrzel',
    kvete: false,
    recepty: 'petrzel',
  },
  {
    id: 'petrzels',
    nazev: 'Petržel salátová',
    latinsky: 'Petroselinum crispum var. crispum',
    truhlik: 2,
    kresba: 'petrzel',
    kvete: false,
    recepty: 'petrzel',
  },
  {
    id: 'petrzelh',
    nazev: 'Petržel hrubolistá',
    latinsky: 'Petroselinum crispum var. neapolitanum',
    truhlik: 2,
    kresba: 'petrzel',
    kvete: false,
    recepty: 'petrzel',
  },
  {
    id: 'libecek',
    nazev: 'Libeček lékařský',
    latinsky: 'Levisticum officinale',
    truhlik: 2,
    kresba: 'libecek',
    kvete: false,
    recepty: 'libecek',
  },
  {
    id: 'koriandr',
    nazev: 'Koriandr setý',
    latinsky: 'Coriandrum sativum',
    truhlik: 2,
    kresba: 'kopr',
    kvete: true,
    recepty: 'koriandr',
  },
  {
    id: 'kerblik',
    nazev: 'Kerblík třebule',
    latinsky: 'Anthriscus cerefolium',
    truhlik: 2,
    kresba: 'petrzel',
    kvete: true,
    recepty: 'kerblik',
  },
  {
    id: 'celer',
    nazev: 'Celer listový',
    latinsky: 'Apium graveolens',
    truhlik: 2,
    kresba: 'libecek',
    kvete: false,
    recepty: 'celer',
  },
  {
    id: 'majoranka',
    nazev: 'Majoránka zahradní',
    latinsky: 'Origanum majorana',
    truhlik: 2,
    kresba: 'oregano',
    kvete: true,
    recepty: 'majoranka',
  },
  {
    id: 'pomeranc',
    nazev: 'Pomerančová máta',
    latinsky: "Mentha × piperita 'Orange'",
    truhlik: 3,
    kresba: 'mata',
    kvete: false,
    recepty: ['pomeranc', 'mata'],
  },
  {
    id: 'cokolada',
    nazev: 'Máta čokoládová',
    latinsky: "Mentha × piperita 'Chocolate'",
    truhlik: 3,
    kresba: 'mata',
    kvete: true,
    recepty: ['cokolada', 'mata'],
  },
  {
    id: 'marinka',
    nazev: 'Mařinka vonná',
    latinsky: 'Galium odoratum',
    truhlik: 3,
    kresba: 'marinka',
    kvete: true,
    recepty: 'marinka',
  },
  {
    id: 'rimska',
    nazev: 'Máta římská',
    latinsky: "Mentha spicata 'Roman'",
    truhlik: 3,
    kresba: 'mata',
    kvete: false,
    recepty: 'mata',
  },
  {
    id: 'jablecna',
    nazev: 'Máta jablečná',
    latinsky: 'Mentha suaveolens',
    truhlik: 3,
    kresba: 'medunka',
    kvete: false,
    recepty: ['jablecna', 'mata'],
  },
  {
    id: 'medunka',
    nazev: 'Meduňka lékařská',
    latinsky: 'Melissa officinalis',
    truhlik: 3,
    kresba: 'medunka',
    kvete: false,
    recepty: 'medunka',
  },
  {
    id: 'marocka',
    nazev: 'Máta marocká',
    latinsky: "Mentha spicata 'Moroccan'",
    truhlik: 3,
    kresba: 'mata',
    kvete: true,
    recepty: ['marocka', 'mata'],
  },
  {
    id: 'klasnata',
    nazev: 'Máta klasnatá',
    latinsky: 'Mentha spicata',
    truhlik: 3,
    kresba: 'mata',
    kvete: true,
    recepty: 'mata',
  },
  {
    id: 'santa',
    nazev: 'Šanta kočičí',
    latinsky: 'Nepeta cataria',
    truhlik: 3,
    kresba: 'yzop',
    kvete: true,
    recepty: 'santa',
  },
  {
    id: 'lipie',
    nazev: 'Lipie sladká',
    latinsky: 'Lippia dulcis',
    truhlik: 4,
    kresba: 'marinka',
    kvete: true,
    recepty: 'lipie',
  },
  {
    id: 'stevie',
    nazev: 'Stévie',
    latinsky: 'Stevia rebaudiana',
    truhlik: 4,
    kresba: 'verbena',
    kvete: true,
    recepty: 'stevie',
  },
  {
    id: 'verbena',
    nazev: 'Citronová verbena',
    latinsky: 'Aloysia citrodora',
    truhlik: 4,
    kresba: 'verbena',
    kvete: false,
    recepty: 'verbena',
  },
  {
    id: 'kminek',
    nazev: 'Bazalka na kmínku',
    latinsky: 'Ocimum basilicum',
    truhlik: 4,
    kresba: 'kminek',
    kvete: false,
    recepty: 'bazalka',
  },
  {
    id: 'bazalkas',
    nazev: 'Bazalka salátová',
    latinsky: 'Ocimum basilicum var. crispum',
    truhlik: 4,
    kresba: 'bazalka',
    kvete: false,
    recepty: 'bazalka',
  },
  {
    id: 'bazalka',
    nazev: 'Bazalka pravá',
    latinsky: 'Ocimum basilicum',
    truhlik: 4,
    kresba: 'bazalka',
    kvete: false,
    recepty: 'bazalka',
  },
  {
    id: 'bazalkaf',
    nazev: 'Bazalka fialová',
    latinsky: "Ocimum basilicum 'Purpurascens'",
    truhlik: 4,
    kresba: 'bazalka',
    kvete: false,
    recepty: ['bazalkaf', 'bazalka'],
  },
  {
    id: 'bazalkac',
    nazev: 'Bazalka citronová',
    latinsky: 'Ocimum × citriodorum',
    truhlik: 4,
    kresba: 'medunka',
    kvete: false,
    recepty: ['bazalkac', 'bazalka'],
  },
  {
    id: 'rymovnik',
    nazev: 'Rýmovník',
    latinsky: 'Plectranthus amboinicus',
    truhlik: 5,
    kresba: 'rymovnik',
    kvete: false,
    recepty: 'rymovnik',
  },
  {
    id: 'anginovnik',
    nazev: 'Angínovník',
    latinsky: 'Iris domestica',
    truhlik: 5,
    kresba: 'anginovnik',
    kvete: true,
    recepty: 'anginovnik',
  },
  {
    id: 'rericha',
    nazev: 'Řeřicha setá',
    latinsky: 'Lepidium sativum',
    truhlik: 5,
    kresba: 'krez',
    kvete: false,
    recepty: 'krez',
  },
  {
    id: 'trezalka',
    nazev: 'Třezalka tečkovaná',
    latinsky: 'Hypericum perforatum',
    truhlik: 5,
    kresba: 'trezalka',
    kvete: true,
    recepty: 'trezalka',
  },
  {
    id: 'stovik',
    nazev: 'Šťovík kyselý',
    latinsky: 'Rumex acetosa',
    truhlik: 5,
    kresba: 'stovik',
    kvete: true,
    recepty: 'stovik',
  },
  {
    id: 'ostropestrec',
    nazev: 'Ostropestřec mariánský',
    latinsky: 'Silybum marianum',
    truhlik: 5,
    kresba: 'ostropestrec',
    kvete: true,
    recepty: 'ostropestrec',
  },
  {
    id: 'cola',
    nazev: 'Pelyněk colový',
    latinsky: "Artemisia abrotanum 'Cola'",
    truhlik: 5,
    kresba: 'pelynek',
    kvete: false,
    recepty: 'cola',
  },
  {
    id: 'pelynek',
    nazev: 'Pelyněk pravý',
    latinsky: 'Artemisia absinthium',
    truhlik: 5,
    kresba: 'pelynek',
    kvete: true,
    recepty: 'pelynek',
  },
  {
    id: 'brotan',
    nazev: 'Pelyněk brotan',
    latinsky: 'Artemisia abrotanum',
    truhlik: 5,
    kresba: 'pelynek',
    kvete: false,
    recepty: 'brotan',
  },
  {
    id: 'materidouska',
    nazev: 'Mateřídouška',
    latinsky: 'Thymus serpyllum',
    truhlik: 6,
    kresba: 'tymian',
    kvete: true,
    recepty: 'materidouska',
  },
  {
    id: 'materidouskac',
    nazev: 'Mateřídouška citronová',
    latinsky: 'Thymus × citriodorus',
    truhlik: 6,
    kresba: 'tymian',
    kvete: true,
    recepty: ['materidouskac', 'materidouska'],
  },
  {
    id: 'oregano',
    nazev: 'Oregano (dobromysl)',
    latinsky: 'Origanum vulgare',
    truhlik: 6,
    kresba: 'oregano',
    kvete: true,
    recepty: 'oregano',
  },
  {
    id: 'fenykl',
    nazev: 'Fenykl obecný',
    latinsky: 'Foeniculum vulgare',
    truhlik: 6,
    kresba: 'kopr',
    kvete: true,
    recepty: 'fenykl',
  },
  {
    id: 'kopr',
    nazev: 'Kopr vonný',
    latinsky: 'Anethum graveolens',
    truhlik: 6,
    kresba: 'kopr',
    kvete: true,
    recepty: 'kopr',
  },
  {
    id: 'pazitka',
    nazev: 'Pažitka pobřežní',
    latinsky: 'Allium schoenoprasum',
    truhlik: 6,
    kresba: 'pazitka',
    kvete: true,
    recepty: 'pazitka',
  },
];

// Recepty. Víc odrůd může sdílet jednu sadu (třeba všechny máty mají "mata").

// ===== Ikony, pohlednice a vrstvy truhlíku =====

const ZELENE = { stonek: '#1a3d3a', listSvetly: '#2f7a33', listTmavy: '#1d6b5e' };

// Pět pravidel zahrádky (skládaný návod)
const PRAVIDLA = [
  {
    nazev: 'Přivoňte a ochutnejte',
    text: 'Klidně přímo ze zahrádky.',
    obrazek: (
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <circle cx="40" cy="30" r="9" fill="#f2b63a" />
        <g fill="#e8823d">
          <circle cx="40" cy="13" r="9" />
          <circle cx="56" cy="25" r="9" />
          <circle cx="50" cy="44" r="9" />
          <circle cx="30" cy="44" r="9" />
          <circle cx="24" cy="25" r="9" />
        </g>
        <circle cx="40" cy="30" r="9" fill="#f2b63a" />
        <path
          d="M40 52v26M40 70c6-8 14-9 20-7-3 7-12 11-20 7z"
          fill="#4a9b4e"
          stroke="#4a9b4e"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    nazev: 'Utrhněte si',
    text: 'Pár lístků domů do kuchyně.',
    obrazek: (
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <g fill="none" stroke="#0f2420" strokeWidth="6" strokeLinecap="round">
          <path d="M30 52L54 8M50 52L26 8" />
        </g>
        <g fill="none" stroke="#e8823d" strokeWidth="7">
          <circle cx="23" cy="63" r="11" />
          <circle cx="57" cy="63" r="11" />
        </g>
      </svg>
    ),
  },
  {
    nazev: 'Trhejte šetrně',
    text: 'Jen lístky. Kořeny nechte v zemi.',
    obrazek: (
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <path d="M40 46V14" stroke="#4a9b4e" strokeWidth="5" strokeLinecap="round" />
        <path d="M40 30C24 30 17 20 18 9c14 0 22 8 22 21zM40 38c16 0 23-9 22-20-14 0-22 7-22 20z" fill="#4a9b4e" />
        <rect x="4" y="46" width="72" height="30" rx="4" fill="#7b451c" />
        <path
          d="M40 48v22M40 54c-6 6-12 6-16 14M40 54c6 6 12 6 16 14"
          fill="none"
          stroke="#f7f2e8"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    nazev: 'Nechte i ostatním',
    text: 'Berte jen to, co opravdu využijete.',
    obrazek: (
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <g transform="scale(1.66)">
          <path d="M24 46V6" stroke="#1d6b5e" strokeWidth="3" strokeLinecap="round" />
          <path d="M24 34c-9 1-15-4-16-13 9-1 15 4 16 13zM24 20C17 20 12 15 12 7c8 0 12 5 12 13z" fill="#4a9b4e" />
          <path
            d="M24 34c9 1 15-4 16-13-9-1-15 4-16 13zM24 20c7 0 12-5 12-13-8 0-12 5-12 13z"
            fill="none"
            stroke="#2f7a33"
            strokeWidth="1.8"
            strokeDasharray="2.5 2.5"
          />
        </g>
      </svg>
    ),
  },
  {
    nazev: 'Zalijte, když je sucho',
    text: 'Pomůže i sklenka vody.',
    obrazek: (
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <path d="M40 4c15 20 24 32 24 46a24 24 0 0 1-48 0C16 36 25 24 40 4z" fill="#2d8a7a" />
        <path d="M27 50c0 8 5 13 12 14" fill="none" stroke="#f7f2e8" strokeWidth="5" strokeLinecap="round" />
      </svg>
    ),
  },
];

// Vrstvy truhlíku shora dolů
const VRSTVY = [
  {
    nazev: 'Vlněná mulčovací deka',
    text: 'Místo plastové fólie. Drží vlhkost, potlačuje plevel a sama se rozloží.',
    obrazek: (
      <svg viewBox="0 0 260 128" aria-hidden="true">
        <path d="M130 6l124 52-124 52L6 58z" fill="#ebe2cf" />
        <path d="M6 58l124 52v12L6 70zM254 58l-124 52v12l124-52z" fill="#cac5b5" />
        <path
          d="M60 58c14-12 20 8 34-2s20 8 34-2 20 8 34-2 20 8 34-2M92 40c12-8 18 6 30-2s18 6 30-2M92 78c12-8 18 6 30-2s18 6 30-2"
          fill="none"
          stroke="#e8823d"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    nazev: 'Zemina z Jeny',
    text: 'Standardní mix z kompostárny, bohatý na živiny.',
    obrazek: (
      <svg viewBox="0 0 260 160" aria-hidden="true">
        <path d="M130 6l124 52-124 52L6 58z" fill="#54391d" />
        <path d="M6 58l124 52v44L6 102z" fill="#312e1f" />
        <path d="M254 58l-124 52v44l124-52z" fill="#0f2420" />
        <g fill="#a9531a">
          <circle cx="90" cy="52" r="4" />
          <circle cx="150" cy="38" r="4" />
          <circle cx="180" cy="62" r="5" />
          <circle cx="120" cy="82" r="4" />
        </g>
      </svg>
    ),
  },
  {
    nazev: 'Nádoba Olla',
    text: 'Celkem jich je zakopaných 8, každá na 5 litrů. Voda prosakuje přímo ke kořenům.',
    obrazek: (
      <svg viewBox="0 0 260 170" aria-hidden="true">
        <path d="M112 22h36v26c26 8 42 30 42 56 0 36-26 56-60 56s-60-20-60-56c0-26 16-48 42-56z" fill="#e8823d" />
        <path d="M148 22v26c26 8 42 30 42 56 0 36-26 56-60 56 22-10 34-30 34-58 0-24-10-44-30-54V22z" fill="#a9531a" />
        <rect x="104" y="12" width="52" height="14" rx="6" fill="#a9531a" />
        <g fill="#2d8a7a">
          <path d="M44 84c6 8 8 12 8 16a8 8 0 0 1-16 0c0-4 2-8 8-16zM216 84c6 8 8 12 8 16a8 8 0 0 1-16 0c0-4 2-8 8-16zM26 122c5 7 7 10 7 13a7 7 0 0 1-14 0c0-3 2-6 7-13zM234 122c5 7 7 10 7 13a7 7 0 0 1-14 0c0-3 2-6 7-13z" />
        </g>
      </svg>
    ),
  },
  {
    nazev: 'Vrstva od sousedů',
    text: 'Spodní třetina je listí, tráva a štěpka. Kompostuje a drží vodu.',
    obrazek: (
      <svg viewBox="0 0 260 150" aria-hidden="true">
        <path d="M130 6l124 52-124 52L6 58z" fill="#4a9b4e" />
        <path d="M6 58l124 52v32L6 90z" fill="#2f7a33" />
        <path d="M254 58l-124 52v32l124-52z" fill="#1d6b5e" />
        <g fill="#8cbc89">
          <ellipse cx="86" cy="52" rx="16" ry="6" transform="rotate(-20 86 52)" />
          <ellipse cx="160" cy="76" rx="16" ry="6" transform="rotate(16 160 76)" />
        </g>
        <g fill="#7b451c">
          <ellipse cx="140" cy="36" rx="16" ry="6" transform="rotate(24 140 36)" />
          <ellipse cx="110" cy="80" rx="15" ry="5" transform="rotate(-8 110 80)" />
        </g>
        <path d="M176 46l28 8M60 64l22 8" stroke="#f2b63a" strokeWidth="6" />
      </svg>
    ),
  },
  {
    nazev: 'Nopová fólie',
    text: 'Po celém obvodu odděluje zeminu od dřeva.',
    obrazek: (
      <svg viewBox="0 0 260 160" aria-hidden="true">
        <path d="M130 6l124 52-124 52L6 58z" fill="#1a3d3a" />
        <path d="M6 58l124 52v44L6 102z" fill="#2d8a7a" />
        <path d="M254 58l-124 52v44l124-52z" fill="#1d6b5e" />
        <g fill="#88b9ab">
          <circle cx="28" cy="80" r="4" />
          <circle cx="52" cy="90" r="4" />
          <circle cx="76" cy="100" r="4" />
          <circle cx="100" cy="110" r="4" />
          <circle cx="40" cy="102" r="4" />
          <circle cx="64" cy="112" r="4" />
          <circle cx="88" cy="122" r="4" />
          <circle cx="112" cy="122" r="4" />
        </g>
        <g fill="#2d8a7a">
          <circle cx="232" cy="80" r="4" />
          <circle cx="208" cy="90" r="4" />
          <circle cx="184" cy="100" r="4" />
          <circle cx="160" cy="110" r="4" />
          <circle cx="220" cy="102" r="4" />
          <circle cx="196" cy="112" r="4" />
          <circle cx="172" cy="122" r="4" />
          <circle cx="148" cy="122" r="4" />
        </g>
      </svg>
    ),
  },
  {
    nazev: 'Smrkové dřevo',
    text: 'Opálené a natřené, aby lépe odolávalo vlhkosti.',
    obrazek: (
      <svg viewBox="0 0 260 186" aria-hidden="true">
        <path d="M130 4l126 54-126 54L4 58z" fill="#c96b2c" />
        <path d="M130 18l94 40-94 40-94-40z" fill="#0f2420" />
        <path d="M4 58l126 54v72L4 130z" fill="#a9531a" />
        <path d="M256 58l-126 54v72l126-54z" fill="#7b451c" />
        <path d="M4 82l126 54 126-54M4 106l126 54 126-54" fill="none" stroke="#54391d" strokeWidth="3" />
      </svg>
    ),
  },
];

// ===== Kresby bylinek =====

// Kresby bylinek: každý list ze dvou půlek (světlá a stínová), plus žilka, stonek a květ. Základna je v bodě 60,170.
const n1 = (v) => Math.round(v * 10) / 10;
const pen = () => ({ stem: '', a: '', b: '', rib: '', bloom: '', core: '' });
const lf = (o, x, y, l, w, deg, bare) => {
  const t = (deg * Math.PI) / 180,
    c = Math.cos(t),
    s = -Math.sin(t);
  const p = (u, v) => n1(x + c * l * u - s * w * v) + ' ' + n1(y + s * l * u + c * w * v);
  const tip = p(1, 0),
    root = n1(x) + ' ' + n1(y);
  o.a += 'M' + root + 'C' + p(0.18, 0.72) + ' ' + p(0.62, 0.66) + ' ' + tip + 'L' + root + 'Z';
  o.b += 'M' + root + 'C' + p(0.18, -0.72) + ' ' + p(0.62, -0.66) + ' ' + tip + 'L' + root + 'Z';
  if (!bare) o.rib += 'M' + root + 'L' + p(0.86, 0);
};
const cir = (x, y, q) =>
  'M' +
  n1(x - q) +
  ' ' +
  n1(y) +
  'a' +
  q +
  ' ' +
  q +
  ' 0 1 0 ' +
  2 * q +
  ' 0a' +
  q +
  ' ' +
  q +
  ' 0 1 0 ' +
  -2 * q +
  ' 0Z';
const pet = (o, x, y, l, w, deg) => {
  const k = pen();
  lf(k, x, y, l, w, deg, 1);
  o.bloom += k.a + k.b;
};
const flower = (o, x, y, l, w, n, q) => {
  for (let i = 0; i < n; i++) pet(o, x, y, l, w, 90 + (i * 360) / n);
  if (q) o.core += cir(x, y, q);
};
const pr = (o, x, y0, y1, n, l0, l1, w, deg, lean, bare) => {
  for (let i = 0; i < n; i++) {
    const t = n > 1 ? i / (n - 1) : 0,
      y = y0 + (y1 - y0) * t,
      xx = x + (lean || 0) * t,
      l = l0 + (l1 - l0) * t,
      k = (w * l) / l0;
    lf(o, xx, y, l, k, deg + t * 12, bare);
    lf(o, xx, y, l, k, 180 - deg - t * 12, bare);
  }
};
const DRAW = {
  mata: (o) => {
    o.stem = 'M60 170V34M60 140C50 122 40 112 34 92M60 140C70 122 80 112 86 92';
    pr(o, 60, 146, 58, 6, 38, 20, 17, 14);
    lf(o, 60, 44, 24, 13, 90);
    lf(o, 60, 48, 18, 10, 48);
    lf(o, 60, 48, 18, 10, 132);
    lf(o, 34, 94, 20, 11, 110);
    lf(o, 86, 94, 20, 11, 70);
    flower(o, 60, 22, 7, 4, 5);
  },
  medunka: (o) => {
    o.stem = 'M60 170C56 130 42 104 36 66M60 170C64 134 78 114 84 84';
    [
      [50, 124, 26],
      [43, 98, 24],
      [38, 76, 20],
    ].forEach((p) => {
      lf(o, p[0], p[1], p[2], 19, 20);
      lf(o, p[0], p[1], p[2], 19, 165);
    });
    lf(o, 36, 68, 24, 18, 98);
    [
      [72, 122, 24],
      [80, 98, 22],
    ].forEach((p) => {
      lf(o, p[0], p[1], p[2], 18, 15);
      lf(o, p[0], p[1], p[2], 18, 162);
    });
    lf(o, 84, 86, 24, 17, 82);
    lf(o, 60, 162, 26, 17, 30);
    lf(o, 60, 162, 26, 17, 150);
  },
  bazalka: (o) => {
    o.stem = 'M60 170V78';
    pr(o, 60, 142, 92, 4, 46, 32, 30, 18);
    lf(o, 60, 92, 40, 26, 58);
    lf(o, 60, 92, 40, 26, 122);
    lf(o, 60, 88, 46, 28, 90);
  },
  kminek: (o) => {
    o.stem = 'M60 170V84';
    for (let k = 0; k < 3; k++)
      for (let i = 0; i < 12 - k * 3; i++) {
        const a = (i * 360) / (12 - k * 3) + k * 20,
          q = 30 - k * 12;
        lf(o, 60 + Math.cos((a * Math.PI) / 180) * q, 62 - Math.sin((a * Math.PI) / 180) * q, 18, 12, a);
      }
    lf(o, 60, 74, 22, 14, 90);
  },
  rozmaryn: (o) => {
    o.stem = 'M60 170V24M60 160C42 128 34 104 30 70M60 160C78 128 86 108 90 80';
    pr(o, 60, 150, 34, 16, 18, 12, 4.5, 42, 0, 1);
    for (let i = 0; i < 9; i++) {
      const t = i / 8,
        x = 44 - 14 * t,
        y = 128 - 54 * t,
        u = 76 + 14 * t,
        v = 128 - 44 * t;
      lf(o, x, y, 13, 4, 55, 1);
      lf(o, x, y, 13, 4, 150, 1);
      lf(o, u, v, 13, 4, 30, 1);
      lf(o, u, v, 13, 4, 125, 1);
    }
    lf(o, 60, 34, 13, 4, 90, 1);
    lf(o, 30, 74, 13, 4, 98, 1);
    lf(o, 90, 84, 13, 4, 82, 1);
  },
  tymian: (o) => {
    [
      [22, 84, -38],
      [40, 60, -20],
      [60, 48, 0],
      [80, 62, 20],
      [98, 88, 38],
    ].forEach((p) => {
      o.stem += 'M60 170C60 140 ' + n1(60 + p[2] * 0.8) + ' 120 ' + p[0] + ' ' + p[1];
      for (let i = 0; i < 6; i++) {
        const t = 0.34 + i * 0.12,
          x = 60 + p[2] * t * (0.75 + 0.25 * t),
          y = 170 - (170 - p[1]) * t;
        lf(o, x, y, 10, 6.5, 20, 1);
        lf(o, x, y, 10, 6.5, 160, 1);
      }
      flower(o, p[0], p[1] - 2, 7, 5, 5, 1.6);
    });
  },
  salvej: (o) => {
    o.stem = 'M60 170V112';
    [
      [18, 52, 14],
      [162, 52, 14],
      [38, 70, 16],
      [142, 70, 16],
      [58, 92, 17],
      [122, 92, 17],
      [76, 106, 16],
      [104, 106, 16],
    ].forEach((p, i) => lf(o, 60, 162 - i * 5, p[1], p[2], p[0]));
  },
  salvejk: (o) => {
    o.stem = 'M60 170V30';
    pr(o, 60, 156, 96, 4, 48, 28, 14, 22);
    for (let i = 0; i < 6; i++) {
      const y = 84 - i * 10;
      pet(o, 60, y, 13 - i, 7, 30);
      pet(o, 60, y, 13 - i, 7, 150);
    }
    pet(o, 60, 34, 10, 6, 90);
  },
  oregano: (o) => {
    o.stem = 'M60 170V60M60 118L34 74M60 118L86 78';
    pr(o, 60, 154, 84, 6, 24, 15, 15, 14);
    pr(o, 43, 90, 90, 1, 14, 14, 9, 20);
    pr(o, 77, 92, 92, 1, 14, 14, 9, 20);
    [
      [60, 48],
      [48, 56],
      [72, 56],
      [34, 64],
      [25, 72],
      [86, 68],
      [95, 76],
    ].forEach((p) => flower(o, p[0], p[1], 8, 6, 5, 1.8));
  },
  levandule: (o) => {
    [
      [18, 58, -42],
      [38, 36, -22],
      [60, 26, 0],
      [82, 38, 22],
      [102, 62, 42],
    ].forEach((p) => {
      o.stem += 'M60 170C60 130 ' + n1(60 + p[2] * 0.7) + ' 110 ' + p[0] + ' ' + p[1];
      const a = (Math.atan2(p[2], 110) * 180) / Math.PI;
      for (let i = 0; i < 6; i++) {
        const x = p[0] - p[2] * 0.055 * i,
          y = p[1] + i * 7;
        pet(o, x, y, 11, 7, 48 - a);
        pet(o, x, y, 11, 7, 132 - a);
      }
      pet(o, p[0], p[1], 10, 6, 90 - a);
    });
    [22, 42, 64, 116, 138, 158].forEach((d) => lf(o, 60, 168, 48, 6, d, 1));
  },
  pazitka: (o) => {
    for (let i = 0; i < 13; i++) {
      const d = 62 + i * 4.8;
      lf(o, 48 + i * 2, 170, 92 + ((i * 37) % 34), 4, 180 - d, 1);
    }
    o.stem = 'M56 170L38 46M62 170L66 30M66 170L90 58';
    [
      [38, 42, 14],
      [66, 26, 15],
      [90, 54, 13],
    ].forEach((p) => {
      for (let i = 0; i < 14; i++) pet(o, p[0], p[1], p[2], 4.5, (i * 360) / 14);
      o.core += cir(p[0], p[1], 3);
    });
  },
  petrzel: (o) => {
    [
      [24, 88],
      [44, 56],
      [78, 52],
      [98, 86],
    ].forEach((p) => {
      o.stem += 'M60 170C60 130 ' + n1((60 + p[0]) / 2) + ' 120 ' + p[0] + ' ' + p[1];
      [90, 40, 140].forEach((d) => lf(o, p[0], p[1], 26, 16, d));
      [5, 175].forEach((d) => lf(o, p[0], p[1] + 6, 20, 12, d));
    });
    lf(o, 56, 130, 22, 13, 150);
    lf(o, 64, 130, 22, 13, 30);
  },
  libecek: (o) => {
    o.stem = 'M60 170V40M60 130L26 86M60 130L94 86M60 96L38 62M60 96L82 62';
    [
      [60, 46, 30],
      [26, 90, 27],
      [94, 90, 27],
      [38, 66, 22],
      [82, 66, 22],
    ].forEach((p) => [90, 40, 140].forEach((d) => lf(o, p[0], p[1], p[2], 15, d)));
    lf(o, 60, 152, 34, 16, 18);
    lf(o, 60, 152, 34, 16, 162);
  },
  kopr: (o) => {
    o.stem = 'M60 170V62M60 142L30 112M60 142L90 112M60 112L34 84M60 112L86 84';
    [-38, -24, -9, 9, 24, 38].forEach((k) => {
      const y = 34 + Math.abs(k) * 0.35;
      o.stem += 'M60 64L' + (60 + k) + ' ' + n1(y);
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        o.bloom += cir(60 + k + Math.cos(a) * 5, y - 3 + Math.sin(a) * 4, 2.2);
      }
    });
    [
      [30, 112],
      [90, 112],
      [34, 84],
      [86, 84],
      [46, 128],
      [74, 128],
    ].forEach((p) => [10, 40, 70, 110, 140, 170].forEach((d) => lf(o, p[0], p[1], 19, 2.6, d, 1)));
  },
  santolina: (o) => {
    [
      [26, 78, -34],
      [44, 58, -16],
      [62, 48, 2],
      [80, 60, 20],
      [96, 82, 36],
    ].forEach((p) => {
      o.stem += 'M60 170C60 140 ' + n1(60 + p[2] * 0.8) + ' 120 ' + p[0] + ' ' + p[1];
      o.bloom += cir(p[0], p[1] - 6, 8);
      o.core += cir(p[0], p[1] - 6, 3);
    });
    for (let i = 0; i < 15; i++) lf(o, 60, 168, 52 + ((i * 23) % 22), 5, 12 + i * 11, 1);
  },
  yzop: (o) => {
    [
      [34, 54, -26],
      [60, 32, 0],
      [86, 56, 26],
    ].forEach((p) => {
      o.stem += 'M60 170C60 140 ' + n1(60 + p[2] * 0.8) + ' 120 ' + p[0] + ' ' + p[1];
      for (let i = 0; i < 5; i++) {
        const y = p[1] + i * 9,
          x = p[0] - p[2] * 0.07 * i;
        pet(o, x, y, 12, 8, 20);
        pet(o, x, y, 12, 8, 160);
      }
      pet(o, p[0], p[1] + 2, 12, 7, 90);
      for (let i = 0; i < 4; i++) {
        const t = 0.25 + i * 0.13,
          x = 60 + p[2] * t * 0.9,
          y = 170 - (170 - p[1]) * t;
        lf(o, x, y, 20, 7, 28, 1);
        lf(o, x, y, 20, 7, 152, 1);
      }
    });
  },
  netresk: (o) => {
    [
      [60, 136, 1],
      [26, 154, 0.5],
      [94, 154, 0.5],
    ].forEach((c) =>
      [
        [14, 46, 20],
        [11, 32, 17],
        [7, 18, 12],
      ].forEach((k, j) => {
        for (let i = 0; i < k[0]; i++) lf(o, c[0], c[1], k[1] * c[2], k[2] * c[2], (i * 360) / k[0] + j * 13);
      }),
    );
  },
  marinka: (o) => {
    o.stem = 'M60 170V48M60 120L34 78M60 120L86 82';
    [
      [60, 140, 30],
      [60, 108, 27],
      [60, 76, 22],
      [34, 84, 18],
      [86, 88, 18],
    ].forEach((p) => [0, 28, 152, 180, 208, 332].forEach((d) => lf(o, p[0], p[1], p[2], 9, d)));
    [
      [60, 44],
      [48, 52],
      [72, 52],
      [34, 66],
      [86, 70],
    ].forEach((p) => flower(o, p[0], p[1], 9, 6, 4, 1.5));
  },
  verbena: (o) => {
    o.stem = 'M60 170C62 120 58 80 66 34';
    [
      [61, 146, 46],
      [61, 120, 46],
      [60, 94, 40],
      [61, 70, 32],
      [63, 50, 24],
    ].forEach((p) => {
      lf(o, p[0], p[1], p[2], 10, 22);
      lf(o, p[0], p[1], p[2], 10, 158);
    });
    lf(o, 66, 38, 24, 8, 84);
    flower(o, 46, 34, 5, 4, 5, 1);
    flower(o, 84, 30, 5, 4, 5, 1);
    o.stem += 'M62 54L46 34M64 48L84 30';
  },
  rymovnik: (o) => {
    o.stem = 'M60 170V70M60 140L34 104M60 140L88 106';
    [
      [60, 148],
      [60, 112],
    ].forEach((p) => {
      lf(o, p[0], p[1], 34, 32, 12);
      lf(o, p[0], p[1], 34, 32, 168);
    });
    lf(o, 60, 80, 34, 30, 90);
    lf(o, 60, 84, 28, 26, 45);
    lf(o, 60, 84, 28, 26, 135);
    lf(o, 34, 106, 26, 24, 110);
    lf(o, 88, 108, 26, 24, 70);
  },
  anginovnik: (o) => {
    [100, 122, 142, 80, 58, 38].forEach((d, i) => lf(o, 60, 168, 112 - i * 7, 13, d));
    o.stem = 'M60 170C64 110 74 70 78 40M70 84L48 50';
    [
      [78, 36, 17],
      [48, 46, 15],
    ].forEach((p) => flower(o, p[0], p[1], p[2], 11, 6, 3.4));
  },
  krez: (o) => {
    for (let i = 0; i < 9; i++) {
      const x = 16 + i * 11,
        y = 108 + ((i * 17) % 26);
      o.stem += 'M' + x + ' 170L' + (x + 2) + ' ' + y;
      [40, 90, 140].forEach((d) => lf(o, x + 2, y, 13, 8, d, 1));
    }
  },
  trezalka: (o) => {
    o.stem = 'M60 170V62M60 122L32 76M60 122L88 78';
    pr(o, 60, 154, 92, 5, 22, 15, 9, 24);
    pr(o, 42, 92, 92, 1, 12, 12, 6, 30);
    pr(o, 78, 94, 94, 1, 12, 12, 6, 30);
    [
      [60, 46, 15],
      [32, 64, 14],
      [88, 66, 14],
    ].forEach((p) => flower(o, p[0], p[1], p[2], 10, 5, 4));
  },
  stovik: (o) => {
    [
      [60, 96],
      [84, 84],
      [106, 92],
      [38, 74],
      [128, 82],
      [146, 60],
    ].forEach((p) => lf(o, 60, 168, p[1], 22, p[0]));
    o.stem = 'M60 170C66 110 70 70 74 22';
    for (let i = 0; i < 9; i++) {
      o.bloom += cir(73 + (i % 2 ? 5 : -4), 24 + i * 7, 3.6);
    }
  },
  ostropestrec: (o) => {
    o.stem = 'M60 170V56';
    [
      [60, 152, 52, 18, 14],
      [60, 152, 52, 18, 166],
      [60, 128, 46, 16, 30],
      [60, 128, 46, 16, 150],
      [60, 104, 32, 12, 44],
      [60, 104, 32, 12, 136],
    ].forEach((p) => lf(o, ...p));
    for (let i = 0; i < 11; i++) pet(o, 60, 54, 34 - Math.abs(5 - i) * 1.6, 5, 30 + i * 12);
    [200, 225, 250, 290, 315, 340, 0, 180].forEach((d) => lf(o, 60, 58, 20, 8, d, 1));
  },
  pelynek: (o) => {
    [
      [30, 66, -30],
      [60, 34, 0],
      [90, 70, 30],
    ].forEach((p) => {
      o.stem += 'M60 170C60 140 ' + n1(60 + p[2] * 0.8) + ' 120 ' + p[0] + ' ' + p[1];
      for (let i = 0; i < 6; i++) {
        const t = 0.24 + i * 0.14,
          x = 60 + p[2] * t * (0.8 + 0.2 * t),
          y = 170 - (170 - p[1]) * t,
          l = 24 - i * 2;
        [18, 44, 136, 162].forEach((d) => lf(o, x, y, l, 4.6, d, 1));
      }
      lf(o, p[0], p[1] + 4, 16, 5, 90, 1);
    });
    [
      [30, 62],
      [60, 30],
      [90, 66],
    ].forEach((p) => {
      o.bloom += cir(p[0], p[1], 3.4) + cir(p[0] - 7, p[1] + 9, 3) + cir(p[0] + 7, p[1] + 9, 3);
    });
  },
};
// Hotové kresby: stem = stonek, a/b = světlá a tmavá půlka listů, bloom = květ, core = střed květu.
const KRESBY = {};
Object.keys(DRAW).forEach((k) => {
  const o = pen();
  DRAW[k](o);
  KRESBY[k] = o;
});

// ===== QR platba =====

// QR platby na účet zahrádky 2002976495 / 2010.

// Stejný kód, jaký je teď na webu. Pozor: má v sobě předvyplněnou částku 30 Kč.
const QR_30_KC = {
  velikost: 41,
  cesta:
    'M0 0h7v1h-7zM8 0h1v1h-1zM10 0h4v1h-4zM15 0h2v1h-2zM18 0h1v1h-1zM20 0h3v1h-3zM26 0h1v1h-1zM29 0h3v1h-3zM34 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM9 1h5v1h-5zM16 1h3v1h-3zM20 1h1v1h-1zM24 1h3v1h-3zM34 1h1v1h-1zM40 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h1v1h-1zM13 2h3v1h-3zM18 2h4v1h-4zM23 2h1v1h-1zM26 2h2v1h-2zM29 2h1v1h-1zM32 2h1v1h-1zM34 2h1v1h-1zM36 2h3v1h-3zM40 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM9 3h2v1h-2zM16 3h1v1h-1zM18 3h1v1h-1zM24 3h1v1h-1zM26 3h1v1h-1zM31 3h2v1h-2zM34 3h1v1h-1zM36 3h3v1h-3zM40 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM10 4h3v1h-3zM17 4h3v1h-3zM21 4h1v1h-1zM23 4h1v1h-1zM26 4h2v1h-2zM29 4h1v1h-1zM32 4h1v1h-1zM34 4h1v1h-1zM36 4h3v1h-3zM40 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h7v1h-7zM20 5h1v1h-1zM25 5h1v1h-1zM28 5h1v1h-1zM32 5h1v1h-1zM34 5h1v1h-1zM40 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h1v1h-1zM24 6h1v1h-1zM26 6h1v1h-1zM28 6h1v1h-1zM30 6h1v1h-1zM32 6h1v1h-1zM34 6h7v1h-7zM10 7h2v1h-2zM22 7h1v1h-1zM27 7h2v1h-2zM30 7h1v1h-1zM0 8h1v1h-1zM2 8h1v1h-1zM6 8h2v1h-2zM9 8h1v1h-1zM12 8h3v1h-3zM16 8h1v1h-1zM18 8h2v1h-2zM22 8h2v1h-2zM26 8h1v1h-1zM29 8h1v1h-1zM32 8h1v1h-1zM35 8h1v1h-1zM38 8h1v1h-1zM40 8h1v1h-1zM1 9h3v1h-3zM8 9h1v1h-1zM10 9h1v1h-1zM14 9h2v1h-2zM17 9h3v1h-3zM21 9h3v1h-3zM26 9h1v1h-1zM28 9h1v1h-1zM32 9h1v1h-1zM35 9h1v1h-1zM39 9h2v1h-2zM1 10h1v1h-1zM4 10h4v1h-4zM9 10h1v1h-1zM12 10h1v1h-1zM14 10h2v1h-2zM17 10h1v1h-1zM19 10h6v1h-6zM26 10h2v1h-2zM29 10h1v1h-1zM31 10h2v1h-2zM34 10h2v1h-2zM40 10h1v1h-1zM0 11h3v1h-3zM4 11h1v1h-1zM7 11h1v1h-1zM10 11h1v1h-1zM13 11h1v1h-1zM18 11h1v1h-1zM27 11h1v1h-1zM30 11h2v1h-2zM33 11h1v1h-1zM36 11h2v1h-2zM0 12h1v1h-1zM2 12h1v1h-1zM5 12h3v1h-3zM9 12h3v1h-3zM14 12h1v1h-1zM16 12h1v1h-1zM18 12h2v1h-2zM21 12h1v1h-1zM23 12h3v1h-3zM27 12h1v1h-1zM30 12h1v1h-1zM32 12h3v1h-3zM38 12h1v1h-1zM40 12h1v1h-1zM0 13h1v1h-1zM3 13h1v1h-1zM5 13h1v1h-1zM7 13h1v1h-1zM10 13h1v1h-1zM12 13h3v1h-3zM18 13h1v1h-1zM21 13h2v1h-2zM24 13h1v1h-1zM29 13h1v1h-1zM32 13h1v1h-1zM34 13h1v1h-1zM40 13h1v1h-1zM0 14h2v1h-2zM6 14h4v1h-4zM11 14h1v1h-1zM13 14h1v1h-1zM15 14h1v1h-1zM17 14h3v1h-3zM21 14h1v1h-1zM24 14h2v1h-2zM27 14h1v1h-1zM29 14h1v1h-1zM32 14h3v1h-3zM36 14h5v1h-5zM1 15h3v1h-3zM9 15h2v1h-2zM12 15h2v1h-2zM15 15h2v1h-2zM22 15h3v1h-3zM26 15h1v1h-1zM30 15h4v1h-4zM36 15h1v1h-1zM3 16h2v1h-2zM6 16h1v1h-1zM8 16h1v1h-1zM10 16h2v1h-2zM14 16h2v1h-2zM19 16h2v1h-2zM24 16h1v1h-1zM27 16h3v1h-3zM32 16h3v1h-3zM39 16h2v1h-2zM1 17h1v1h-1zM3 17h2v1h-2zM8 17h1v1h-1zM11 17h2v1h-2zM14 17h2v1h-2zM18 17h4v1h-4zM23 17h2v1h-2zM28 17h4v1h-4zM34 17h1v1h-1zM38 17h3v1h-3zM1 18h1v1h-1zM6 18h4v1h-4zM13 18h3v1h-3zM17 18h4v1h-4zM23 18h6v1h-6zM31 18h1v1h-1zM34 18h2v1h-2zM37 18h1v1h-1zM39 18h2v1h-2zM3 19h1v1h-1zM5 19h1v1h-1zM7 19h1v1h-1zM11 19h2v1h-2zM14 19h1v1h-1zM16 19h1v1h-1zM18 19h2v1h-2zM21 19h1v1h-1zM23 19h1v1h-1zM26 19h2v1h-2zM29 19h1v1h-1zM31 19h1v1h-1zM33 19h2v1h-2zM36 19h2v1h-2zM40 19h1v1h-1zM0 20h2v1h-2zM3 20h1v1h-1zM5 20h2v1h-2zM11 20h2v1h-2zM14 20h2v1h-2zM17 20h2v1h-2zM20 20h2v1h-2zM25 20h2v1h-2zM28 20h2v1h-2zM33 20h2v1h-2zM37 20h4v1h-4zM1 21h1v1h-1zM4 21h1v1h-1zM7 21h6v1h-6zM15 21h1v1h-1zM18 21h1v1h-1zM20 21h1v1h-1zM24 21h3v1h-3zM28 21h1v1h-1zM31 21h1v1h-1zM33 21h3v1h-3zM39 21h1v1h-1zM1 22h2v1h-2zM6 22h2v1h-2zM10 22h1v1h-1zM13 22h2v1h-2zM16 22h12v1h-12zM30 22h6v1h-6zM37 22h2v1h-2zM40 22h1v1h-1zM1 23h5v1h-5zM8 23h1v1h-1zM11 23h1v1h-1zM16 23h1v1h-1zM19 23h1v1h-1zM26 23h1v1h-1zM30 23h1v1h-1zM32 23h3v1h-3zM37 23h1v1h-1zM40 23h1v1h-1zM1 24h1v1h-1zM3 24h1v1h-1zM6 24h3v1h-3zM12 24h1v1h-1zM14 24h1v1h-1zM18 24h1v1h-1zM22 24h2v1h-2zM26 24h1v1h-1zM28 24h2v1h-2zM31 24h2v1h-2zM34 24h1v1h-1zM37 24h1v1h-1zM40 24h1v1h-1zM0 25h1v1h-1zM2 25h1v1h-1zM8 25h1v1h-1zM13 25h2v1h-2zM16 25h4v1h-4zM21 25h3v1h-3zM26 25h1v1h-1zM28 25h2v1h-2zM31 25h1v1h-1zM33 25h1v1h-1zM40 25h1v1h-1zM5 26h3v1h-3zM11 26h2v1h-2zM15 26h1v1h-1zM18 26h7v1h-7zM26 26h3v1h-3zM30 26h5v1h-5zM37 26h2v1h-2zM40 26h1v1h-1zM1 27h3v1h-3zM5 27h1v1h-1zM8 27h1v1h-1zM12 27h2v1h-2zM23 27h1v1h-1zM26 27h2v1h-2zM30 27h1v1h-1zM33 27h1v1h-1zM37 27h1v1h-1zM39 27h2v1h-2zM0 28h1v1h-1zM3 28h4v1h-4zM9 28h3v1h-3zM15 28h2v1h-2zM18 28h4v1h-4zM23 28h1v1h-1zM25 28h1v1h-1zM28 28h2v1h-2zM31 28h4v1h-4zM37 28h2v1h-2zM1 29h1v1h-1zM3 29h2v1h-2zM13 29h1v1h-1zM18 29h1v1h-1zM20 29h1v1h-1zM22 29h1v1h-1zM25 29h2v1h-2zM28 29h1v1h-1zM39 29h2v1h-2zM0 30h2v1h-2zM3 30h1v1h-1zM5 30h2v1h-2zM8 30h1v1h-1zM11 30h2v1h-2zM14 30h1v1h-1zM16 30h3v1h-3zM20 30h2v1h-2zM23 30h1v1h-1zM26 30h1v1h-1zM28 30h1v1h-1zM30 30h3v1h-3zM35 30h1v1h-1zM37 30h4v1h-4zM3 31h1v1h-1zM9 31h4v1h-4zM16 31h1v1h-1zM19 31h2v1h-2zM22 31h1v1h-1zM26 31h3v1h-3zM30 31h1v1h-1zM34 31h1v1h-1zM39 31h2v1h-2zM0 32h2v1h-2zM6 32h2v1h-2zM9 32h3v1h-3zM13 32h2v1h-2zM16 32h1v1h-1zM22 32h3v1h-3zM29 32h1v1h-1zM31 32h6v1h-6zM39 32h2v1h-2zM8 33h1v1h-1zM10 33h1v1h-1zM12 33h1v1h-1zM14 33h1v1h-1zM17 33h1v1h-1zM19 33h2v1h-2zM23 33h5v1h-5zM32 33h1v1h-1zM36 33h1v1h-1zM39 33h2v1h-2zM0 34h7v1h-7zM8 34h2v1h-2zM11 34h1v1h-1zM14 34h3v1h-3zM19 34h5v1h-5zM27 34h1v1h-1zM29 34h4v1h-4zM34 34h1v1h-1zM36 34h1v1h-1zM39 34h2v1h-2zM0 35h1v1h-1zM6 35h1v1h-1zM9 35h1v1h-1zM12 35h2v1h-2zM16 35h2v1h-2zM22 35h1v1h-1zM24 35h2v1h-2zM27 35h2v1h-2zM30 35h3v1h-3zM36 35h2v1h-2zM0 36h1v1h-1zM2 36h3v1h-3zM6 36h1v1h-1zM13 36h2v1h-2zM17 36h1v1h-1zM19 36h5v1h-5zM25 36h1v1h-1zM27 36h14v1h-14zM0 37h1v1h-1zM2 37h3v1h-3zM6 37h1v1h-1zM11 37h4v1h-4zM16 37h2v1h-2zM19 37h1v1h-1zM22 37h1v1h-1zM24 37h1v1h-1zM28 37h1v1h-1zM30 37h1v1h-1zM32 37h1v1h-1zM36 37h4v1h-4zM0 38h1v1h-1zM2 38h3v1h-3zM6 38h1v1h-1zM8 38h1v1h-1zM12 38h3v1h-3zM17 38h12v1h-12zM30 38h2v1h-2zM35 38h2v1h-2zM40 38h1v1h-1zM0 39h1v1h-1zM6 39h1v1h-1zM9 39h1v1h-1zM11 39h1v1h-1zM15 39h1v1h-1zM17 39h2v1h-2zM23 39h1v1h-1zM27 39h2v1h-2zM30 39h4v1h-4zM37 39h1v1h-1zM0 40h7v1h-7zM8 40h7v1h-7zM16 40h1v1h-1zM22 40h1v1h-1zM26 40h2v1h-2zM30 40h4v1h-4zM36 40h1v1h-1zM40 40h1v1h-1z',
};

// Tentýž účet a zpráva, ale bez částky. Člověk si ji v bance doplní sám.
const QR_BEZ_CASTKY = {
  velikost: 37,
  cesta:
    'M0 0h7v1h-7zM9 0h2v1h-2zM13 0h1v1h-1zM16 0h1v1h-1zM18 0h2v1h-2zM22 0h2v1h-2zM26 0h1v1h-1zM30 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM10 1h2v1h-2zM13 1h3v1h-3zM17 1h2v1h-2zM21 1h4v1h-4zM27 1h1v1h-1zM30 1h1v1h-1zM36 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM9 2h3v1h-3zM13 2h1v1h-1zM15 2h1v1h-1zM17 2h2v1h-2zM22 2h2v1h-2zM27 2h2v1h-2zM30 2h1v1h-1zM32 2h3v1h-3zM36 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM10 3h1v1h-1zM12 3h1v1h-1zM16 3h1v1h-1zM19 3h2v1h-2zM24 3h1v1h-1zM27 3h2v1h-2zM30 3h1v1h-1zM32 3h3v1h-3zM36 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM9 4h1v1h-1zM11 4h2v1h-2zM14 4h1v1h-1zM17 4h1v1h-1zM20 4h1v1h-1zM22 4h4v1h-4zM27 4h1v1h-1zM30 4h1v1h-1zM32 4h3v1h-3zM36 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h2v1h-2zM11 5h2v1h-2zM15 5h8v1h-8zM27 5h2v1h-2zM30 5h1v1h-1zM36 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h1v1h-1zM24 6h1v1h-1zM26 6h1v1h-1zM28 6h1v1h-1zM30 6h7v1h-7zM9 7h1v1h-1zM11 7h3v1h-3zM16 7h6v1h-6zM23 7h1v1h-1zM26 7h3v1h-3zM0 8h1v1h-1zM3 8h1v1h-1zM5 8h2v1h-2zM8 8h1v1h-1zM10 8h3v1h-3zM14 8h1v1h-1zM16 8h1v1h-1zM20 8h6v1h-6zM27 8h1v1h-1zM29 8h1v1h-1zM31 8h1v1h-1zM0 9h1v1h-1zM3 9h2v1h-2zM9 9h2v1h-2zM12 9h5v1h-5zM18 9h1v1h-1zM20 9h2v1h-2zM24 9h5v1h-5zM30 9h2v1h-2zM33 9h1v1h-1zM35 9h1v1h-1zM0 10h4v1h-4zM6 10h2v1h-2zM9 10h3v1h-3zM13 10h1v1h-1zM15 10h1v1h-1zM18 10h3v1h-3zM26 10h1v1h-1zM28 10h1v1h-1zM30 10h1v1h-1zM35 10h2v1h-2zM0 11h1v1h-1zM4 11h2v1h-2zM7 11h1v1h-1zM10 11h2v1h-2zM14 11h1v1h-1zM16 11h1v1h-1zM18 11h2v1h-2zM21 11h1v1h-1zM24 11h6v1h-6zM31 11h2v1h-2zM0 12h1v1h-1zM3 12h1v1h-1zM5 12h2v1h-2zM8 12h2v1h-2zM12 12h7v1h-7zM21 12h2v1h-2zM25 12h3v1h-3zM29 12h2v1h-2zM32 12h3v1h-3zM36 12h1v1h-1zM1 13h1v1h-1zM8 13h3v1h-3zM12 13h2v1h-2zM15 13h1v1h-1zM17 13h3v1h-3zM21 13h1v1h-1zM25 13h2v1h-2zM28 13h2v1h-2zM31 13h1v1h-1zM34 13h1v1h-1zM1 14h8v1h-8zM12 14h3v1h-3zM16 14h1v1h-1zM18 14h1v1h-1zM20 14h1v1h-1zM22 14h4v1h-4zM28 14h2v1h-2zM32 14h1v1h-1zM34 14h1v1h-1zM36 14h1v1h-1zM0 15h1v1h-1zM4 15h2v1h-2zM8 15h2v1h-2zM12 15h1v1h-1zM14 15h1v1h-1zM17 15h1v1h-1zM20 15h2v1h-2zM23 15h1v1h-1zM25 15h1v1h-1zM29 15h5v1h-5zM35 15h1v1h-1zM0 16h1v1h-1zM3 16h1v1h-1zM6 16h1v1h-1zM10 16h1v1h-1zM12 16h1v1h-1zM14 16h1v1h-1zM16 16h2v1h-2zM19 16h4v1h-4zM24 16h2v1h-2zM27 16h1v1h-1zM29 16h4v1h-4zM34 16h1v1h-1zM36 16h1v1h-1zM2 17h1v1h-1zM4 17h1v1h-1zM8 17h3v1h-3zM15 17h1v1h-1zM18 17h1v1h-1zM21 17h8v1h-8zM32 17h4v1h-4zM0 18h1v1h-1zM5 18h9v1h-9zM21 18h2v1h-2zM24 18h1v1h-1zM26 18h1v1h-1zM28 18h1v1h-1zM30 18h2v1h-2zM34 18h3v1h-3zM2 19h1v1h-1zM5 19h1v1h-1zM8 19h1v1h-1zM13 19h10v1h-10zM28 19h1v1h-1zM30 19h1v1h-1zM34 19h1v1h-1zM36 19h1v1h-1zM1 20h1v1h-1zM4 20h1v1h-1zM6 20h2v1h-2zM10 20h1v1h-1zM14 20h1v1h-1zM16 20h1v1h-1zM18 20h5v1h-5zM25 20h1v1h-1zM27 20h1v1h-1zM30 20h1v1h-1zM32 20h5v1h-5zM0 21h3v1h-3zM12 21h1v1h-1zM14 21h4v1h-4zM22 21h1v1h-1zM25 21h5v1h-5zM31 21h1v1h-1zM33 21h2v1h-2zM0 22h3v1h-3zM4 22h5v1h-5zM12 22h1v1h-1zM16 22h1v1h-1zM19 22h1v1h-1zM21 22h1v1h-1zM24 22h2v1h-2zM28 22h1v1h-1zM30 22h3v1h-3zM34 22h3v1h-3zM0 23h1v1h-1zM2 23h2v1h-2zM5 23h1v1h-1zM10 23h3v1h-3zM14 23h1v1h-1zM16 23h1v1h-1zM18 23h4v1h-4zM25 23h2v1h-2zM29 23h5v1h-5zM36 23h1v1h-1zM0 24h1v1h-1zM5 24h2v1h-2zM8 24h2v1h-2zM12 24h1v1h-1zM14 24h8v1h-8zM24 24h2v1h-2zM28 24h3v1h-3zM32 24h2v1h-2zM3 25h2v1h-2zM8 25h2v1h-2zM11 25h1v1h-1zM14 25h2v1h-2zM19 25h4v1h-4zM24 25h1v1h-1zM28 25h1v1h-1zM31 25h1v1h-1zM33 25h1v1h-1zM0 26h1v1h-1zM4 26h3v1h-3zM8 26h5v1h-5zM15 26h2v1h-2zM18 26h1v1h-1zM22 26h2v1h-2zM29 26h2v1h-2zM32 26h1v1h-1zM34 26h1v1h-1zM36 26h1v1h-1zM1 27h1v1h-1zM7 27h1v1h-1zM10 27h1v1h-1zM13 27h1v1h-1zM16 27h4v1h-4zM21 27h1v1h-1zM23 27h4v1h-4zM30 27h3v1h-3zM35 27h1v1h-1zM0 28h8v1h-8zM11 28h1v1h-1zM13 28h1v1h-1zM15 28h1v1h-1zM19 28h1v1h-1zM21 28h1v1h-1zM26 28h8v1h-8zM36 28h1v1h-1zM8 29h3v1h-3zM15 29h2v1h-2zM20 29h4v1h-4zM25 29h1v1h-1zM27 29h2v1h-2zM32 29h2v1h-2zM35 29h1v1h-1zM0 30h7v1h-7zM9 30h2v1h-2zM13 30h2v1h-2zM18 30h1v1h-1zM20 30h1v1h-1zM22 30h1v1h-1zM24 30h1v1h-1zM28 30h1v1h-1zM30 30h1v1h-1zM32 30h5v1h-5zM0 31h1v1h-1zM6 31h1v1h-1zM8 31h2v1h-2zM12 31h1v1h-1zM15 31h5v1h-5zM21 31h1v1h-1zM23 31h1v1h-1zM26 31h1v1h-1zM28 31h1v1h-1zM32 31h3v1h-3zM36 31h1v1h-1zM0 32h1v1h-1zM2 32h3v1h-3zM6 32h1v1h-1zM9 32h2v1h-2zM13 32h6v1h-6zM20 32h4v1h-4zM25 32h2v1h-2zM28 32h5v1h-5zM35 32h2v1h-2zM0 33h1v1h-1zM2 33h3v1h-3zM6 33h1v1h-1zM8 33h1v1h-1zM10 33h1v1h-1zM12 33h2v1h-2zM15 33h1v1h-1zM17 33h1v1h-1zM20 33h2v1h-2zM24 33h2v1h-2zM27 33h3v1h-3zM32 33h3v1h-3zM0 34h1v1h-1zM2 34h3v1h-3zM6 34h1v1h-1zM11 34h2v1h-2zM17 34h1v1h-1zM19 34h2v1h-2zM25 34h2v1h-2zM28 34h2v1h-2zM31 34h2v1h-2zM35 34h2v1h-2zM0 35h1v1h-1zM6 35h1v1h-1zM9 35h1v1h-1zM12 35h2v1h-2zM15 35h1v1h-1zM19 35h3v1h-3zM23 35h1v1h-1zM25 35h3v1h-3zM30 35h2v1h-2zM33 35h1v1h-1zM0 36h7v1h-7zM8 36h5v1h-5zM16 36h1v1h-1zM21 36h3v1h-3zM25 36h4v1h-4zM31 36h1v1h-1zM35 36h2v1h-2z',
};

// ===== Vzhled =====

const STYLY = `
/* Stránka bylinkové zahrádky. Písmo se dědí z webu (Poppins). */

.zh-stranka {
  --kremova: #f7f2e8;
  --inkoust: #0f2420;
  --tyrkysova-noc: #1a3d3a;
  --oranzova: #e8823d;
  --zluta: #f2b63a;
  --zelena: #4a9b4e;
  --linka: rgba(15, 36, 32, 0.19);
  --sediva: #adb6ae;

  background: var(--kremova);
  color: var(--inkoust);
  font-size: 16px;
  line-height: 1.6;
  overflow: hidden;
}

.zh-stranka *,
.zh-stranka *::before {
  box-sizing: border-box;
}

.zh-stranka :where(h1, h2, h3, p, ul, ol, dl, dd) {
  margin: 0;
  padding: 0;
}

.zh-stranka :where(ul, ol) {
  list-style: none;
}

.zh-stranka svg {
  display: block;
}

.zh-stranka :where(button, input, textarea) {
  font: inherit;
  color: inherit;
}

.zh-stranka :where(button) {
  cursor: pointer;
}

.zh-stranka :focus-visible {
  outline: 3px solid var(--inkoust);
  outline-offset: 3px;
}

.zh-stranka section[id] {
  scroll-margin-top: 80px; /* výška přilepené hlavičky webu */
}

.zh-sirka {
  width: 100%;
  max-width: 1280px;
  margin-inline: auto;
  padding-inline: clamp(20px, 4.4vw, 56px);
}

/* ---------- Nadpisy ---------- */

.zh-titul,
.zh-nadpis,
.zh-mensiNadpis,
.zh-receptNazev {
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.08;
}

.zh-titul i,
.zh-nadpis i {
  font-weight: 300;
  font-style: italic;
}

.zh-titul {
  font-size: clamp(46px, 9.2vw, 132px);
  letter-spacing: -0.035em;
  line-height: 1;
}

.zh-nadpis {
  font-size: clamp(36px, 5.6vw, 72px);
}

.zh-mensiNadpis {
  font-size: 26px;
}

.zh-zelena {
  color: var(--zelena);
}

/* ---------- Tlačítka ---------- */

.zh-tlacitka {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.zh-tlacitko,
.zh-tlacitkoObrys,
.zh-tlacitkoZlute {
  display: inline-flex;
  align-items: center;
  min-height: 56px;
  padding: 0 28px;
  border: 2px solid var(--inkoust);
  border-radius: 100px;
  font-size: 17px;
  font-weight: 700;
  text-decoration: none;
}

.zh-tlacitko {
  background: var(--inkoust);
  color: var(--kremova);
}

.zh-tlacitkoObrys {
  background: transparent;
  color: var(--inkoust);
}

.zh-tlacitkoZlute {
  border-color: var(--zluta);
  background: var(--zluta);
  color: var(--inkoust);
}

/* ---------- Sáček ---------- */

/* cqw = procento šířky sáčku, díky tomu vypadá stejně v každé velikosti */
.zh-sacekObal {
  display: block;
  width: 100%;
  container-type: inline-size;
}

.zh-sacek {
  display: flex;
  flex-direction: column;
  aspect-ratio: 5 / 7.3;
  overflow: hidden;
  border-radius: 5cqw;
  background: var(--podklad);
  color: var(--text);
  box-shadow: 0 0 0 1px rgba(15, 36, 32, 0.25);
  text-align: left;
}

.zh-sacekSvar {
  flex: none;
  height: 9cqw;
  background: repeating-linear-gradient(90deg, rgba(15, 36, 32, 0.25) 0 0.9cqw, transparent 0.9cqw 2.7cqw);
}

.zh-sacekNazev {
  flex: none;
  padding: 5cqw 7cqw 0;
  font-size: 11cqw;
  font-weight: 800;
  letter-spacing: -0.035em;
  line-height: 1.06;
}

.zh-sacekObrazek {
  position: relative;
  flex: 1 1 0;
  min-height: 0;
}

.zh-sacekSlunce {
  position: absolute;
  bottom: -20cqw;
  left: 11cqw;
  width: 78cqw;
  height: 78cqw;
  border-radius: 50%;
  background: var(--slunce);
}

.zh-sacekBylinka {
  position: absolute;
  bottom: -1cqw;
  left: 20cqw;
  width: 60cqw;
  height: auto;
  overflow: visible;
}

.zh-sacekStitek {
  position: relative;
  flex: none;
  display: flex;
  justify-content: space-between;
  padding: 3.6cqw 7cqw 4cqw;
  background: #f7f2e8;
  color: #0f2420;
  font-size: 5.8cqw;
  font-weight: 600;
  line-height: 1.2;
}

/* ---------- Úvod ---------- */

.zh-uvod {
  padding-top: clamp(112px, 11vw, 150px); /* místo pod průhlednou hlavičkou webu */
  overflow: hidden;
  background: var(--zluta);
}

.zh-uvodRadek {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 20px 48px;
  padding: clamp(24px, 3vw, 40px) 0 clamp(32px, 4vw, 56px);
}

.zh-perex {
  max-width: 560px;
  font-size: clamp(18px, 1.7vw, 22px);
  font-weight: 500;
  line-height: 1.45;
}

.zh-vejir {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  align-items: start;
  height: clamp(170px, 20vw, 300px);
  margin-inline: -1.5vw;
}

.zh-vejir button {
  margin-inline: -1.1vw;
  padding: 0;
  border: 0;
  background: none;
  transform: translateY(var(--posun)) rotate(var(--uhel));
  transition: transform 0.3s cubic-bezier(0.3, 1.5, 0.5, 1);
}

.zh-vejir button:hover {
  z-index: 2;
  transform: translateY(-26px);
}

/* ---------- Výběr sáčků ---------- */

.zh-vyber {
  padding: clamp(56px, 6vw, 84px) 0 clamp(64px, 7vw, 100px);
  background: var(--tyrkysova-noc);
  color: var(--kremova);
}

.zh-vyber :focus-visible {
  outline-color: var(--zluta);
}

.zh-vyberHlava {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px 40px;
}

.zh-truhliky {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(150px, 46%), 1fr));
  gap: 12px;
  margin-top: 30px;
}

.zh-truhliky button {
  min-height: 64px;
  padding: 8px 24px;
  border: 0;
  border-radius: 100px;
  font-weight: 700;
  line-height: 1.15;
  text-align: left;
}

.zh-truhliky button[aria-pressed='true'] {
  box-shadow:
    0 0 0 3px var(--tyrkysova-noc),
    0 0 0 6px var(--zluta);
}

.zh-zasuvka {
  position: relative;
  overflow: auto hidden;
  scrollbar-width: none;
}

.zh-zasuvkaRada {
  display: flex;
  padding: 56px 110px 30px 0;
}

.zh-zasuvkaRada button {
  position: relative;
  flex: 1 1 0;
  min-width: 74px;
  padding: 0;
  border: 0;
  background: none;
  transition: transform 0.28s cubic-bezier(0.3, 1.4, 0.5, 1);
}

.zh-zasuvkaRada button > span {
  width: 168px;
}

.zh-zasuvkaRada button[aria-pressed='true'] {
  z-index: 2;
  transform: translateY(-34px) rotate(2deg);
}

.zh-zasuvkaRada button:not([aria-pressed='true']):hover {
  z-index: 3;
  transform: translateY(-22px) rotate(-2deg);
}

/* ---------- Otevřený sáček s receptem ---------- */

.zh-detail {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 40px clamp(32px, 5vw, 72px);
  margin-top: 20px;
}

.zh-detailSacek {
  flex: 0 1 360px;
  width: 78%;
  margin: 0 auto;
  transform: rotate(-3deg);
}

.zh-list {
  flex: 999 1 480px;
  min-width: 0;
  overflow: hidden;
  border-radius: 20px;
  background: var(--kremova);
  color: var(--inkoust);
}

.zh-list :focus-visible {
  outline-color: var(--inkoust);
}

.zh-listSvar {
  height: 22px;
  background: repeating-linear-gradient(90deg, var(--linka) 0 3px, transparent 3px 9px);
}

.zh-listObsah {
  padding: clamp(24px, 3.4vw, 44px);
}

.zh-rady {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(170px, 100%), 1fr));
  gap: 16px 28px;
  padding-bottom: 24px;
  border-bottom: 2px dashed var(--sediva);
  line-height: 1.42;
}

.zh-rady dt {
  font-weight: 700;
}

.zh-prepinac {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 24px;
}

.zh-prepinac button {
  min-height: 46px;
  padding: 6px 16px;
  border: 2px solid var(--inkoust);
  border-radius: 100px;
  background: transparent;
  font-size: 15px;
  font-weight: 700;
  text-align: left;
}

.zh-prepinac button[aria-pressed='true'] {
  background: var(--inkoust);
  color: var(--kremova);
}

.zh-receptNazev {
  margin: 28px 0 8px;
  font-size: clamp(26px, 2.9vw, 38px);
  text-wrap: balance;
}

.zh-receptCas {
  margin-bottom: 22px;
  font-weight: 700;
}

.zh-receptTelo {
  display: flex;
  flex-wrap: wrap;
  gap: 24px 44px;
}

.zh-receptTelo ul {
  flex: 1 1 190px;
}

.zh-receptTelo ul li {
  padding: 8px 0;
  border-bottom: 1px solid var(--linka);
}

.zh-receptTelo ol {
  flex: 2 1 280px;
  display: grid;
  align-content: start;
  gap: 14px;
  counter-reset: krok;
}

.zh-receptTelo ol li {
  display: grid;
  grid-template-columns: 38px minmax(0, 1fr);
  counter-increment: krok;
}

.zh-receptTelo ol li::before {
  content: counter(krok);
  color: var(--zelena);
  font-size: 26px;
  font-weight: 800;
  line-height: 1;
}

.zh-poznamka {
  max-width: 480px;
  font-size: 20px;
}

.zh-upozorneni {
  margin-top: 28px;
  padding-top: 18px;
  border-top: 2px dashed var(--sediva);
  font-size: 14px;
  line-height: 1.5;
}

.zh-pozor {
  margin: 0 0 24px;
  padding: 14px 18px;
  border-left: 4px solid var(--oranzova);
  border-radius: 4px;
  background: #fbe6d2;
  font-size: 14px;
  line-height: 1.5;
}

.zh-tip {
  margin-top: 20px;
  font-size: 15px;
  font-style: italic;
}

/* ---------- Návod ---------- */

.zh-navod {
  padding-block: clamp(72px, 9vw, 130px) clamp(64px, 8vw, 110px);
}

.zh-navod .zh-nadpis {
  margin-bottom: clamp(32px, 5vw, 64px);
}

.zh-skladacka {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
}

.zh-skladacka > div {
  padding: 34px 26px 40px;
}

.zh-skladacka > div:nth-child(odd) {
  background: #ebe2cf;
  transform: skewY(2.2deg);
}

.zh-skladacka > div:nth-child(even) {
  background: var(--tyrkysova-noc);
  color: var(--kremova);
  transform: skewY(-2.2deg);
}

.zh-skladacka > div:nth-child(even) svg {
  padding: 12px;
  border-radius: 50%;
  background: var(--kremova);
}

.zh-skladacka svg {
  width: 84px;
  height: auto;
  margin-bottom: 22px;
}

.zh-skladacka h3 {
  margin-bottom: 6px;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.01em;
  line-height: 1.2;
}

/* ---------- Kde nás najdete ---------- */

.zh-dvaSloupce {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr));
  gap: 40px clamp(40px, 6vw, 88px);
}

.zh-naStred {
  align-items: center;
  row-gap: 48px;
}

.zh-kde {
  padding: clamp(64px, 8vw, 112px) 0;
  background: var(--tyrkysova-noc);
  color: var(--kremova);
}

.zh-kde .zh-tlacitko {
  border-color: var(--kremova);
  background: var(--kremova);
  color: var(--inkoust);
}

.zh-kde .zh-tlacitkoObrys {
  border-color: var(--kremova);
  color: var(--kremova);
}

.zh-mapa {
  overflow: hidden;
  aspect-ratio: 3 / 2;
  border-radius: 20px;
  background: var(--kremova);
}

.zh-mapa iframe {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
}

.zh-adresa {
  margin: 22px 0 8px;
  font-size: 20px;
  font-weight: 500;
}

.zh-gps {
  margin-bottom: 28px;
  font-weight: 700;
}

/* ---------- Proč ---------- */

.zh-proc {
  padding-block: clamp(72px, 9vw, 130px) clamp(40px, 5vw, 64px);
}

.zh-duvody {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr));
  gap: 24px;
  margin-top: 40px;
}

.zh-duvody > div {
  padding: 34px 30px 38px;
  border-radius: 20px;
}

.zh-duvody > div:nth-child(1) {
  background: var(--oranzova);
}

.zh-duvody > div:nth-child(2) {
  background: var(--tyrkysova-noc);
  color: var(--kremova);
}

.zh-duvody > div:nth-child(3) {
  background: #8cbc89;
}

.zh-duvody p {
  margin-top: 14px;
}

/* ---------- Rozložený truhlík ---------- */

.zh-stavba {
  padding-block: clamp(56px, 7vw, 100px) clamp(72px, 9vw, 130px);
}

.zh-stavbaText {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.zh-stavbaPerex {
  max-width: 420px;
  margin: 22px 0 36px;
  font-size: 20px;
  font-weight: 500;
}

.zh-sazenice {
  max-width: 420px;
  margin-top: auto;
  padding: 28px 30px;
  border: 1px solid var(--linka);
  border-radius: 20px;
}

.zh-sazenice h3 {
  margin-bottom: 14px;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.08;
}

.zh-sazenice p + p {
  margin-top: 10px;
}

.zh-vrstva {
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr);
  align-items: center;
  gap: 0 40px;
}

.zh-vrstva svg {
  width: 100%;
  height: auto;
}

.zh-vrstva h3 {
  margin-bottom: 4px;
  font-size: 19px;
  font-weight: 700;
  line-height: 1.2;
}

/* ---------- Pomozte ---------- */

.zh-pomoc {
  padding: clamp(64px, 8vw, 112px) 0;
  background: var(--oranzova);
}

.zh-pomoc .zh-nadpis {
  margin-bottom: clamp(36px, 4.6vw, 60px);
}

.zh-pomocRadek {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 44px clamp(36px, 5vw, 72px);
}

.zh-pohled {
  flex: 999 1 520px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(230px, 100%), 1fr));
  gap: 24px clamp(28px, 4vw, 56px);
  min-width: 0;
  padding: clamp(24px, 3vw, 40px);
  border-radius: 6px;
  background: var(--kremova);
  transform: rotate(0.8deg);
}

.zh-pohledStrana {
  display: grid;
  align-content: start;
  gap: 14px;
}

.zh-pohledStrana .zh-tlacitko {
  justify-self: start;
  margin-top: 12px;
}

.zh-znamka {
  justify-self: end;
  width: 92px;
  height: auto;
}

.zh-pole {
  display: grid;
  gap: 4px;
  font-size: 15px;
  font-weight: 700;
}

.zh-pole input,
.zh-pole textarea {
  width: 100%;
  min-height: 44px;
  padding: 8px 0;
  border: 0;
  border-bottom: 2px solid var(--inkoust);
  border-radius: 0;
  background: transparent;
  font-size: 18px;
  font-weight: 400;
  resize: none;
}

.zh-uctenkaObal {
  flex: 1 1 300px;
  max-width: 360px;
  margin: 0 auto;
  transform: rotate(-1.6deg);
}

.zh-uctenka {
  --zub: calc(100% - 14px);

  padding: 34px 30px 44px;
  background: var(--kremova);
  clip-path: polygon(
    0 0,
    100% 0,
    100% var(--zub),
    95% 100%,
    90% var(--zub),
    85% 100%,
    80% var(--zub),
    75% 100%,
    70% var(--zub),
    65% 100%,
    60% var(--zub),
    55% 100%,
    50% var(--zub),
    45% 100%,
    40% var(--zub),
    35% 100%,
    30% var(--zub),
    25% 100%,
    20% var(--zub),
    15% 100%,
    10% var(--zub),
    5% 100%,
    0 var(--zub)
  );
}

.zh-uctenka ul {
  margin-top: 18px;
}

.zh-uctenka li {
  padding: 7px 0;
  border-bottom: 2px dotted var(--sediva);
}

.zh-celkem {
  display: flex;
  justify-content: space-between;
  margin: 16px 0 22px;
  font-size: 21px;
  font-weight: 800;
}

.zh-qr {
  width: 190px;
  height: auto;
  margin: 0 auto;
}

.zh-ucet {
  margin-top: 16px;
  font-size: 15px;
  text-align: center;
}

.zh-ucet strong {
  display: block;
  font-size: 22px;
  white-space: nowrap;
}

/* ---------- Akce ---------- */

.zh-akce {
  padding-block: clamp(64px, 8vw, 112px);
}

.zh-akceSeznam {
  margin-top: clamp(28px, 4vw, 48px);
  border-top: 1px solid var(--linka);
}

.zh-akceSeznam li {
  display: grid;
  grid-template-columns: 200px minmax(0, 1fr) auto;
  align-items: baseline;
  gap: 8px 32px;
  padding: 20px 0;
  border-bottom: 1px solid var(--linka);
}

.zh-akceDatum {
  font-weight: 700;
}

.zh-akceSeznam strong {
  display: block;
  font-size: 19px;
  line-height: 1.3;
}

.zh-akceMisto {
  display: block;
  margin-top: 2px;
}

.zh-akceStav {
  font-size: 15px;
  font-weight: 700;
}

/* ---------- Evropská podpora ---------- */

.zh-eu {
  padding: clamp(48px, 6vw, 72px) 0;
  background: #ebe2cf;
}

.zh-loga {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 24px 40px;
  margin: 28px 0;
}

.zh-euText {
  max-width: 720px;
  font-size: 13px;
  line-height: 1.6;
}

/* ---------- Mobil ---------- */

@media (max-width: 860px) {
  .zh-vejir {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    margin-inline: 0;
  }

  .zh-vejir button {
    margin-inline: -3vw;
  }

  .zh-vejir button:nth-child(n + 4) {
    display: none;
  }

  .zh-zasuvkaRada {
    padding-right: 100px;
  }

  .zh-zasuvkaRada button > span {
    width: 150px;
  }

  .zh-skladacka {
    grid-template-columns: minmax(0, 1fr);
  }

  .zh-skladacka > div:nth-child(n) {
    transform: none;
  }

  .zh-akceSeznam li {
    grid-template-columns: minmax(0, 1fr);
  }

  .zh-vrstva {
    grid-template-columns: 112px minmax(0, 1fr);
    align-items: start;
    gap: 0 20px;
    padding: 14px 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .zh-stranka button {
    transition: none;
  }
}
`;
