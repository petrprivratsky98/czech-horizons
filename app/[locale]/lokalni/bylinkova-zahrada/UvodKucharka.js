'use client'
import {useState} from 'react'
import {C} from '@/app/components/Colors'
import {kucharkaBylinky} from './kucharka-data'
import {kresba} from './kucharka-kresby'
import {Sekce, Hlavicka, Tlacitko} from './design'

// Čísla truhlíků tak, jak jsou označené na zahrádce (pořadí odpovídá TRUHLIKY)
const CISLA_TRUHLIKU = [2, 4, 6, 1, 3, 5]

// Silueta bylinky na dlaždici podle čísla truhlíku
const SILUETA = {1: 'levandule', 2: 'petrzel', 3: 'mata', 4: 'bazalka', 5: 'salvej', 6: 'pazitka'}
// Akcentní barvy, na kterých je lépe čitelný tmavý text
const SVETLE_AKCENTY = [C.yellow, C.orange, '#c9793a']

// Text na krémovém pozadí: tmavší odstíny barev značky kvůli kontrastu
const MUTED = '#5c6963'
const BODY = '#3d4a45'
const GREEN_TEXT = '#2f7a33'
const ORANGE_TEXT = '#a9531a'
const LINE = '1px solid rgba(15,36,32,0.12)'
const BOARD = '#132f2c'
const SOIL = '#3d2614'
const PLANK = '#7a4e27'

// Drobné rozdíly ve výšce a odstínu, aby řada odrůd nepůsobila kopírovaně
const HUE = [0, -14, 10, -6, 16, -10, 6, -18, 12]
const SAT = [1, 0.85, 1.1, 0.95, 1.05]
const SCALE = [1, 0.86, 0.94, 0.8, 0.97, 0.88, 0.92]

const TEXTY = {
  cs: {
    label: 'Lokální projekt — Praha 6, Hanspaulka',
    h1a: 'Sousedská', h1b: 'bylinková zahrádka.',
    lead: 'Šest truhlíků a přes 50 druhů bylin, volně přístupných každému, kdo jde kolem. Vyberte truhlík a bylinku. Řekneme vám, jak ji pěstovat, kolik si utrhnout a co z ní uvařit.',
    shuffle: 'Vylosovat recept', findUs: 'Kde nás najdete',
    planters: 'Truhlíky', herbsOf: 'Bylinky v truhlíku',
    herbs: (n) => `${n} bylin`,
    kolik: 'Kolik utrhnout', jak: 'Jak trhat', zima: 'V zimě', sbira: 'Co se sbírá',
    light: 'Světlo', water: 'Zálivka', harvest: 'Sklizeň',
    ing: 'Potřebujete', steps: 'Postup', tip: 'Tip ze zahrádky:', note: 'Dobré vědět:',
    cats: {piti: 'K pití', jidlo: 'K jídlu', sladke: 'Na sladko', zasoba: 'Do zásoby'},
    nonfood: 'Tahle bylinka do kuchyně nepatří.',
    safety: 'Bylinky před použitím opláchněte a berte jen ty, které bezpečně poznáte. Pokud jste těhotná, kojíte nebo berete léky, poraďte se o bylinných čajích s lékařem či lékárníkem.',
    own: 'Máte vlastní recept? Pošlete nám ho ↗',
    ownSubject: 'Recept do kuchařky ze zahrádky',
  },
  en: {
    label: 'Local project — Prague 6, Hanspaulka',
    h1a: 'Community', h1b: 'herb garden.',
    lead: 'Six planters and more than 50 kinds of herbs, open to everyone who passes by. Pick a planter and a herb, and we\'ll tell you how to grow it, how much to pick and what to cook with it.',
    shuffle: 'Random recipe', findUs: 'Find us',
    planters: 'Planters', herbsOf: 'Herbs in the planter',
    herbs: (n) => `${n} herb${n === 1 ? '' : 's'}`,
    kolik: 'How much to pick', jak: 'How to pick', zima: 'In winter', sbira: 'What to pick',
    light: 'Light', water: 'Water', harvest: 'Harvest',
    ing: 'You need', steps: 'Method', tip: 'Garden tip:', note: 'Good to know:',
    cats: {piti: 'To drink', jidlo: 'To eat', sladke: 'Something sweet', zasoba: 'To keep'},
    nonfood: 'This herb doesn\'t belong in the kitchen.',
    safety: 'Rinse herbs before use and only use the ones you can identify with certainty. If you are pregnant, breastfeeding or taking medication, ask a doctor or pharmacist about herbal teas.',
    own: 'Have a recipe of your own? Send it to us ↗',
    ownSubject: 'Recipe for the garden cookbook',
  },
}

const pad2 = (n) => String(n).padStart(2, '0')
const rgba = (hex, a) => `rgba(${[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(',')},${a})`
const kratkyNazev = (nazev) => nazev.split(' / ')[0]
const velkym = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s)

function Silueta({id, barva}) {
  const a = kresba(id)
  return (
    <svg className="uk-silueta" viewBox={a.box} preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      {a.strokes.map((s, k) => <path key={`s${k}`} d={s.d} stroke={barva} strokeWidth={s.w} strokeLinecap="round" fill="none" />)}
      {a.leaves.map((l, k) => <path key={`l${k}`} d={l.d} transform={l.t} fill={barva} />)}
      {a.dots.map((d, k) => <circle key={`d${k}`} cx={d.cx} cy={d.cy} r={d.r} fill={barva} />)}
    </svg>
  )
}

function Rostlina({id, zrcadlit, styl}) {
  const a = kresba(id)
  const [x, , w] = a.box.split(' ').map(Number)
  return (
    <svg className="uk-rostlina" viewBox={a.box} preserveAspectRatio="xMidYMax meet" width="100%" aria-hidden="true" style={styl}>
      <g transform={zrcadlit ? `translate(${2 * x + w} 0) scale(-1 1)` : undefined}>
        {a.strokes.map((s, k) => <path key={`s${k}`} d={s.d} stroke={s.c} strokeWidth={s.w} strokeLinecap="round" fill="none" />)}
        {a.leaves.map((l, k) => (
          <g key={`l${k}`} transform={l.t}>
            <path d={l.d} fill={l.c} />
            <path d={l.rib} stroke={l.rc} strokeWidth="0.7" fill="none" />
          </g>
        ))}
        {a.dots.map((d, k) => <circle key={`d${k}`} cx={d.cx} cy={d.cy} r={d.r} fill={d.c} />)}
      </g>
    </svg>
  )
}

export function UvodKucharka({truhliky, isEN}) {
  const T = isEN ? TEXTY.en : TEXTY.cs
  const poradi = truhliky.map((t, i) => ({t, i, cislo: CISLA_TRUHLIKU[i] ?? i + 1})).sort((a, b) => a.cislo - b.cislo)
  const [stav, setStav] = useState({p: Math.max(0, CISLA_TRUHLIKU.indexOf(1)), i: 0, r: 0})
  const {p, i, r} = stav

  const truhlik = truhliky[p]
  const bylinky = truhlik.bylinky.map((b) => ({...b, k: kucharkaBylinky(b.latinsky, isEN)}))
  const bylinka = bylinky[Math.min(i, bylinky.length - 1)]
  const {k} = bylinka
  const recept = k.recepty[Math.min(r, k.recepty.length - 1)]
  const oBylince = bylinka.popis ? bylinka.popis.split('\n\n')[0] : null

  const vylosovat = () => {
    const jedle = []
    truhliky.forEach((t, ti) => t.bylinky.forEach((b, bi) => {
      const n = kucharkaBylinky(b.latinsky, isEN).recepty.length
      if (n) jedle.push([ti, bi, n])
    }))
    const [ti, bi, n] = jedle[Math.floor(Math.random() * jedle.length)]
    setStav({p: ti, i: bi, r: Math.floor(Math.random() * n)})
    requestAnimationFrame(() => document.getElementById('kucharka')?.scrollIntoView({behavior: 'smooth', block: 'start'}))
  }

  const rady = k.rady
    ? [[T.kolik, k.rady.kolik], [T.jak, k.rady.jak], [T.zima, k.rady.zima]]
    : [[T.sbira, `${velkym(bylinka.coSeSbira)}.`]]
  const pestovani = [[T.light, bylinka.svetlo?.replace(/^světlo/, 'slunce')], [T.water, bylinka.voda], [T.harvest, bylinka.sklizen]].filter(([, v]) => v)

  return (
    <Sekce slot="uvod" id="zahon" uvod>
      <style>{`
        .uk-dlazdice { transition: transform .3s, background .3s, color .3s; }
        .uk-dlazdice:hover { transform: translateY(-4px); }
        .uk-dlazdice:focus-visible, .uk-sloupec:focus-visible { outline: 3px solid ${C.orange}; outline-offset: 3px; }
        .uk-silueta { position: absolute; right: 12px; bottom: 0; width: 150px; height: 170px; display: block; pointer-events: none; }
        .uk-zahon { overflow-x: auto; scrollbar-width: thin; }
        .uk-rostlina { display: block; height: 130px; }
        @media (max-width: 640px) {
          .uk-mrizka { grid-template-columns: 1fr 1fr !important; gap: 10px !important; }
          .uk-dlazdice { height: 140px !important; padding: 16px !important; border-radius: 20px !important; }
          .uk-silueta { right: 4px; width: 76px; height: 100px; opacity: 0.5; }
          .uk-nazev { font-size: 16px !important; }
          .uk-text { max-width: 100% !important; }
          .uk-panel { padding: 10px !important; border-radius: 24px !important; }
          .uk-rostlina { height: 100px; }
          .uk-sloupce { grid-auto-columns: 100px !important; }
        }
      `}</style>
        <Hlavicka h1 stitek={T.label} a={T.h1a} b={T.h1b} lead={T.lead} akce={
          <div style={{display: 'flex', flexWrap: 'wrap', gap: 12}}>
            <Tlacitko onClick={vylosovat}>{T.shuffle}</Tlacitko>
            <Tlacitko href="#mapa" sekundarni>{T.findUs}</Tlacitko>
          </div>
        } />

        <nav className="uk-mrizka" aria-label={T.planters} style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))', gap: 16}}>
          {poradi.map(({t, i: ti, cislo}) => {
            const on = ti === p
            const akcent = t.barvaHex
            return (
              <button key={t.id} type="button" className="uk-dlazdice" aria-pressed={on} onClick={() => setStav({p: ti, i: 0, r: 0})} style={{
                position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                height: 190, padding: '24px 26px', boxSizing: 'border-box', border: 0, borderRadius: 26, cursor: 'pointer',
                fontFamily: 'inherit', textAlign: 'left',
                background: on ? C.dark : C.creamDark, color: on ? C.cream : C.dark,
                transform: on ? 'translateY(-6px)' : undefined,
              }}>
                <Silueta id={SILUETA[cislo] ?? 'mata'} barva={rgba(akcent, on ? 0.75 : 0.45)} />
                <span style={{position: 'relative', alignSelf: 'flex-start', fontSize: 13, fontWeight: 800, padding: '5px 11px', borderRadius: 999, background: akcent, color: SVETLE_AKCENTY.includes(akcent) ? C.ink : C.cream}}>
                  {pad2(cislo)}
                </span>
                <span className="uk-text" style={{position: 'relative', display: 'flex', flexDirection: 'column', gap: 4, maxWidth: '62%'}}>
                  <span className="uk-nazev" style={{fontSize: 'clamp(20px,1.8vw,24px)', lineHeight: 1.08, fontWeight: 800, letterSpacing: '-0.02em'}}>{t.nazev}</span>
                  <span style={{fontSize: 14, opacity: 0.75}}>{T.herbs(t.bylinky.length)}</span>
                </span>
              </button>
            )
          })}
        </nav>

        <div id="kucharka" className="uk-panel" style={{background: C.dark, borderRadius: 32, padding: 20, display: 'flex', flexDirection: 'column', gap: 20, scrollMarginTop: 90}}>
          <div className="uk-zahon" role="group" aria-label={`${T.herbsOf} ${truhlik.nazev}`} style={{borderRadius: 22, background: BOARD}}>
            <div className="uk-sloupce" style={{display: 'grid', gridAutoFlow: 'column', gridAutoColumns: 'minmax(96px, 1fr)', minWidth: '100%'}}>
              {bylinky.map((b, bi) => {
                const on = bi === i
                const zvetseni = SCALE[(bi * 3 + p) % 7] * (on ? 1.06 : 1)
                return (
                  <button key={b.nazev} type="button" className="uk-sloupec" aria-pressed={on} onClick={() => setStav({p, i: bi, r: 0})}
                    style={{display: 'flex', flexDirection: 'column', border: 0, padding: 0, margin: 0, cursor: 'pointer', fontFamily: 'inherit', background: 'transparent'}}>
                    <span style={{display: 'block', padding: '26px 10px 0', margin: '0 4px', borderRadius: '14px 14px 0 0', transition: 'background .3s', background: on ? 'rgba(242,182,58,0.10)' : 'transparent'}}>
                      <Rostlina id={b.k.kresba} zrcadlit={bi % 2 === 1} styl={{
                        transition: 'transform .35s cubic-bezier(.2,.8,.2,1)', transformOrigin: '50% 100%', transform: `scale(${zvetseni.toFixed(3)})`,
                        filter: `hue-rotate(${HUE[(bi + p) % 9]}deg) saturate(${SAT[bi % 5]})`,
                      }} />
                    </span>
                    <span style={{display: 'block', height: 16, background: SOIL}} />
                    <span style={{display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 64, padding: '0 6px', background: PLANK, borderLeft: bi ? '1px solid rgba(40,22,8,0.35)' : 0}}>
                      <span style={{fontSize: 13, fontWeight: 700, lineHeight: 1.2, textAlign: 'center', padding: '6px 11px', borderRadius: 999, transition: 'all .3s', background: on ? C.yellow : 'transparent', color: on ? C.ink : C.cream}}>
                        {kratkyNazev(b.nazev)}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <article aria-live="polite" style={{background: C.cream, color: C.ink, borderRadius: 22, padding: 'clamp(24px,4vw,48px)', display: 'flex', flexWrap: 'wrap', gap: 'clamp(32px,4vw,56px)'}}>
            <aside style={{flex: '1 1 280px', maxWidth: 380, display: 'flex', flexDirection: 'column', gap: 24}}>
              <div>
                <h2 style={{margin: 0, fontSize: 'clamp(36px,4vw,48px)', lineHeight: 1, fontWeight: 800, letterSpacing: '-0.035em', color: C.dark}}>{kratkyNazev(bylinka.nazev)}</h2>
                <div style={{marginTop: 10, fontSize: 15, fontWeight: 300, fontStyle: 'italic', color: MUTED}}>{bylinka.latinsky}</div>
              </div>
              {oBylince && <p style={{margin: 0, fontSize: 15, lineHeight: 1.65, color: BODY}}>{oBylince}</p>}
              {rady.map(([nadpis, text]) => (
                <div key={nadpis} style={{display: 'flex', flexDirection: 'column', gap: 4}}>
                  <div style={{fontSize: 15, fontWeight: 700, color: GREEN_TEXT}}>{nadpis}</div>
                  <div style={{fontSize: 15, lineHeight: 1.6}}>{text}</div>
                </div>
              ))}
              {pestovani.length > 0 && (
                <dl style={{margin: 0, borderTop: LINE}}>
                  {pestovani.map(([klic, hodnota]) => (
                    <div key={klic} style={{display: 'flex', gap: 16, padding: '10px 0', borderBottom: LINE, fontSize: 14, lineHeight: 1.5}}>
                      <dt style={{flex: 'none', width: 72, color: MUTED}}>{klic}</dt>
                      <dd style={{margin: 0}}>{velkym(hodnota)}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </aside>

            <div style={{flex: '999 1 480px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 26}}>
              {recept ? (
                <>
                  <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12}}>
                    {k.recepty.map((rc, ri) => {
                      const on = rc === recept
                      return (
                        <button key={rc.t} type="button" aria-pressed={on} onClick={() => setStav({p, i, r: ri})} style={{
                          textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit', borderRadius: 18, padding: '14px 20px', transition: 'all .3s',
                          background: on ? C.dark : 'transparent', color: on ? C.cream : C.ink,
                          border: `1px solid ${on ? C.dark : 'rgba(15,36,32,0.25)'}`,
                        }}>
                          <span style={{display: 'block', fontSize: 12, fontWeight: 500, color: on ? 'rgba(247,242,232,0.75)' : MUTED}}>{T.cats[rc.cat]}</span>
                          <span style={{display: 'block', marginTop: 4, fontSize: 16, fontWeight: 700}}>{rc.t}</span>
                        </button>
                      )
                    })}
                  </div>
                  <div>
                    <h3 style={{margin: 0, fontSize: 'clamp(28px,3vw,40px)', lineHeight: 1.05, fontWeight: 800, letterSpacing: '-0.03em', color: C.dark}}>{recept.t}</h3>
                    <div style={{marginTop: 10, fontSize: 16, fontWeight: 600, color: ORANGE_TEXT}}>{recept.cas}, {recept.y}</div>
                  </div>
                  <div style={{display: 'flex', flexWrap: 'wrap', gap: 'clamp(28px,4vw,44px)'}}>
                    <div style={{flex: '1 1 220px'}}>
                      <div style={{fontSize: 16, fontWeight: 700, paddingBottom: 8}}>{T.ing}</div>
                      {recept.i.map(([nazev, mnozstvi]) => (
                        <div key={nazev} style={{display: 'flex', justifyContent: 'space-between', gap: 16, padding: '11px 0', borderBottom: LINE, fontSize: 15}}>
                          <span>{nazev}</span><span style={{color: MUTED, textAlign: 'right'}}>{mnozstvi}</span>
                        </div>
                      ))}
                    </div>
                    <div style={{flex: '1.4 1 280px'}}>
                      <div style={{fontSize: 16, fontWeight: 700, paddingBottom: 8}}>{T.steps}</div>
                      <ol style={{listStyle: 'none', margin: 0, padding: 0}}>
                        {recept.s.map((krok, ki) => (
                          <li key={ki} style={{display: 'flex', gap: 18, padding: '9px 0', fontSize: 15, lineHeight: 1.65}}>
                            <span style={{flex: 'none', width: 20, fontSize: 24, lineHeight: 1, fontWeight: 800, color: C.green}}>{ki + 1}</span>
                            <span>{krok}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                  <div style={{background: C.creamDark, borderRadius: 16, padding: '16px 20px', fontSize: 15, lineHeight: 1.6}}>
                    <b style={{fontWeight: 700, color: ORANGE_TEXT}}>{T.tip}</b> {recept.tip}
                  </div>
                  {bylinka.upozorneni && (
                    <p style={{margin: 0, fontSize: 14, lineHeight: 1.6, color: MUTED}}><b style={{color: C.ink}}>{T.note}</b> {bylinka.upozorneni}</p>
                  )}
                </>
              ) : (
                <div style={{display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 560}}>
                  <h3 style={{margin: 0, fontSize: 32, lineHeight: 1.1, fontWeight: 800, letterSpacing: '-0.03em', color: C.dark}}>{T.nonfood}</h3>
                  {bylinka.upozorneni && <p style={{margin: 0, fontSize: 16, lineHeight: 1.7}}>{bylinka.upozorneni}</p>}
                </div>
              )}
            </div>
          </article>

          <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px 32px', padding: '4px 12px 8px', color: 'rgba(247,242,232,0.8)', fontSize: 14, lineHeight: 1.6}}>
            <span style={{maxWidth: 760}}>{T.safety}</span>
            <a href={`mailto:info@czechhorizons.eu?subject=${encodeURIComponent(T.ownSubject)}`} style={{color: C.yellow, fontWeight: 700, textUnderlineOffset: 4}}>{T.own}</a>
          </div>
        </div>
    </Sekce>
  )
}
