'use client'
import {useState} from 'react'
import {C} from '@/app/components/Colors'
import {kucharkaBylinky} from './kucharka-data'
import {kresba} from './kucharka-kresby'

// Text na krémovém pozadí: tmavší odstíny barev značky kvůli kontrastu
const MUTED = '#5c6963'
const GREEN_TEXT = '#2f7a33'
const ORANGE_TEXT = '#a9531a'
const BOARD = '#132f2c'
const SOIL = '#3d2614'
const PLANK = '#7a4e27'

// Drobné rozdíly ve výšce a odstínu, aby řada odrůd nepůsobila kopírovaně
const HUE = [0, -14, 10, -6, 16, -10, 6, -18, 12]
const SAT = [1, 0.85, 1.1, 0.95, 1.05]
const SCALE = [1, 0.86, 0.94, 0.8, 0.97, 0.88, 0.92]

const TEXTY = {
  cs: {
    label: '002 — Kuchařka',
    h2a: 'Co jste', h2b: 'utrhli?',
    lead: 'Vyberte bylinku ze záhonu. Ukážeme vám, co s ní uvařit, a že na to stačí pár lístků.',
    shuffle: 'Vylosovat recept',
    planters: 'Truhlíky',
    kolik: 'Kolik utrhnout', jak: 'Jak trhat', zima: 'V zimě', sbira: 'Co se sbírá',
    ing: 'Potřebujete', steps: 'Postup', tip: 'Tip ze zahrádky:',
    cats: {piti: 'K pití', jidlo: 'K jídlu', sladke: 'Na sladko', zasoba: 'Do zásoby'},
    nonfood: 'Tahle bylinka do kuchyně nepatří.',
    safety: 'Bylinky před použitím opláchněte a berte jen ty, které bezpečně poznáte. Recepty počítají s běžným kuchyňským množstvím. Pokud jste těhotná, kojíte nebo berete léky, poraďte se o bylinných čajích s lékařem či lékárníkem.',
    ownTitle: 'Máte vlastní recept?',
    ownLink: 'Pošlete nám ho, přidáme ho sem ↗',
    ownSubject: 'Recept do kuchařky ze zahrádky',
  },
  en: {
    label: '002 — Cookbook',
    h2a: 'What did you', h2b: 'pick?',
    lead: 'Choose a herb from the planters. We\'ll show you what to cook with it, and that a few leaves are enough.',
    shuffle: 'Random recipe',
    planters: 'Planters',
    kolik: 'How much to pick', jak: 'How to pick', zima: 'In winter', sbira: 'What to pick',
    ing: 'You need', steps: 'Method', tip: 'Garden tip:',
    cats: {piti: 'To drink', jidlo: 'To eat', sladke: 'Something sweet', zasoba: 'To keep'},
    nonfood: 'This herb doesn\'t belong in the kitchen.',
    safety: 'Rinse herbs before use and only use the ones you can identify with certainty. The recipes use normal kitchen amounts. If you are pregnant, breastfeeding or taking medication, ask a doctor or pharmacist about herbal teas.',
    ownTitle: 'Have a recipe of your own?',
    ownLink: 'Send it to us and we\'ll add it ↗',
    ownSubject: 'Recipe for the garden cookbook',
  },
}

const kratkyNazev = (nazev) => nazev.split(' / ')[0]
const velkym = (s) => s.charAt(0).toUpperCase() + s.slice(1)

function Rostlina({id, zrcadlit, styl}) {
  const a = kresba(id)
  const [x, , w] = a.box.split(' ').map(Number)
  return (
    <svg className="kucharka-rostlina" viewBox={a.box} preserveAspectRatio="xMidYMax meet" width="100%" aria-hidden="true" style={styl}>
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

export function Kucharka({truhliky, isEN, vyber}) {
  const T = isEN ? TEXTY.en : TEXTY.cs
  const vychozi = Math.max(0, truhliky.findIndex((t) => t.id === 'svezi-predni'))
  const [stav, setStav] = useState({p: vychozi, i: 0, r: 0})
  // Výběr zvenku (odkaz „Recepty“ z karty bylinky v záhonu)
  const [posledniVyber, setPosledniVyber] = useState(vyber)
  if (vyber !== posledniVyber) {
    setPosledniVyber(vyber)
    if (vyber) setStav({p: vyber.p, i: vyber.i, r: 0})
  }
  const {p, i, r} = stav

  const truhlik = truhliky[p]
  const bylinky = truhlik.bylinky.map((b) => ({...b, k: kucharkaBylinky(b.latinsky, isEN)}))
  const bylinka = bylinky[Math.min(i, bylinky.length - 1)]
  const {k} = bylinka
  const recept = k.recepty[Math.min(r, k.recepty.length - 1)]

  const vylosovat = () => {
    const jedle = []
    truhliky.forEach((t, ti) => t.bylinky.forEach((b, bi) => {
      const n = kucharkaBylinky(b.latinsky, isEN).recepty.length
      if (n) jedle.push([ti, bi, n])
    }))
    const [ti, bi, n] = jedle[Math.floor(Math.random() * jedle.length)]
    setStav({p: ti, i: bi, r: Math.floor(Math.random() * n)})
  }

  const rady = k.rady
    ? [[T.kolik, k.rady.kolik], [T.jak, k.rady.jak], [T.zima, k.rady.zima]]
    : [[T.sbira, `${velkym(bylinka.coSeSbira)}.`]]

  return (
    <section id="kucharka" style={{background: C.dark, color: C.cream, position: 'relative'}}>
      <style>{`
        .kucharka-zahon { overflow-x: auto; scrollbar-width: thin; }
        .kucharka-rostlina { display: block; height: 150px; }
        .kucharka-sloupec:focus-visible { outline: 2px solid ${C.yellow}; outline-offset: -4px; }
        @media (max-width: 760px) {
          .kucharka-rostlina { height: 104px; }
          .kucharka-mrizka { grid-auto-columns: 104px !important; }
          .kucharka-truhliky { flex-wrap: nowrap !important; overflow-x: auto; margin: 0 calc(-1 * clamp(24px,5vw,80px)); padding: 0 clamp(24px,5vw,80px) 4px; scrollbar-width: none; }
          .kucharka-truhliky button { flex: none; }
        }
      `}</style>
      <div style={{maxWidth: 1400, margin: '0 auto', padding: 'clamp(60px,8vw,100px) clamp(24px,5vw,80px)', display: 'flex', flexDirection: 'column', gap: 'clamp(32px,4vw,48px)'}}>

        <header style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 'clamp(24px,3vw,40px)'}}>
          <div>
            <div style={{fontSize: 'clamp(11px,0.85vw,14px)', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 700, marginBottom: 16, color: C.yellow}}>
              <span style={{color: C.orange}}>❋</span> {T.label}
            </div>
            <h2 style={{margin: 0, fontSize: 'clamp(48px,7vw,104px)', lineHeight: 0.92, fontWeight: 800, letterSpacing: '-0.04em'}}>
              {T.h2a}<br /><span style={{fontWeight: 300, fontStyle: 'italic', color: C.yellow}}>{T.h2b}</span>
            </h2>
          </div>
          <div style={{flex: '0 1 440px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 24}}>
            <p style={{margin: 0, fontSize: 'clamp(16px,1.3vw,20px)', lineHeight: 1.6, color: 'rgba(247,242,232,0.85)'}}>{T.lead}</p>
            <button type="button" onClick={vylosovat} style={{border: 0, cursor: 'pointer', fontFamily: 'inherit', background: C.orange, color: C.ink, borderRadius: 999, padding: '0 28px', height: 52, fontSize: 15, fontWeight: 700}}>
              {T.shuffle}
            </button>
          </div>
        </header>

        <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
          <nav className="kucharka-truhliky" aria-label={T.planters} style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>
            {truhliky.map((t, ti) => {
              const on = ti === p
              return (
                <button key={t.id} type="button" aria-pressed={on} onClick={() => setStav({p: ti, i: 0, r: 0})} style={{
                  cursor: 'pointer', fontFamily: 'inherit', fontSize: 14, fontWeight: 600, padding: '10px 18px', borderRadius: 999, transition: 'all .3s',
                  background: on ? C.cream : 'transparent', color: on ? C.dark : C.cream,
                  border: `1px solid ${on ? C.cream : 'rgba(247,242,232,0.25)'}`,
                }}>
                  {t.nazev}
                </button>
              )
            })}
          </nav>

          <div className="kucharka-zahon" style={{borderRadius: 28, background: BOARD}}>
            <div className="kucharka-mrizka" style={{display: 'grid', gridAutoFlow: 'column', gridAutoColumns: 'minmax(96px, 1fr)', minWidth: '100%'}}>
              {bylinky.map((b, bi) => {
                const on = bi === i
                const zvetseni = SCALE[(bi * 3 + p) % 7] * (on ? 1.06 : 1)
                return (
                  <button key={b.nazev} type="button" className="kucharka-sloupec" aria-pressed={on} onClick={() => setStav({p, i: bi, r: 0})}
                    style={{display: 'flex', flexDirection: 'column', border: 0, padding: 0, margin: 0, cursor: 'pointer', fontFamily: 'inherit', background: 'transparent'}}>
                    <span style={{display: 'block', padding: '32px 10px 0', margin: '0 4px', borderRadius: '16px 16px 0 0', transition: 'background .3s', background: on ? 'rgba(242,182,58,0.10)' : 'transparent'}}>
                      <Rostlina id={b.k.kresba} zrcadlit={bi % 2 === 1} styl={{
                        transition: 'transform .35s cubic-bezier(.2,.8,.2,1)', transformOrigin: '50% 100%', transform: `scale(${zvetseni.toFixed(3)})`,
                        filter: `hue-rotate(${HUE[(bi + p) % 9]}deg) saturate(${SAT[bi % 5]})`,
                      }} />
                    </span>
                    <span style={{display: 'block', height: 20, background: SOIL}} />
                    <span style={{display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 72, padding: '0 6px', background: PLANK, borderLeft: bi ? '1px solid rgba(40,22,8,0.35)' : 0}}>
                      <span style={{fontSize: 14, fontWeight: 700, lineHeight: 1.2, textAlign: 'center', padding: '7px 12px', borderRadius: 999, transition: 'all .3s', background: on ? C.yellow : 'transparent', color: on ? C.ink : C.cream}}>
                        {kratkyNazev(b.nazev)}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        <article aria-live="polite" style={{background: C.cream, color: C.ink, borderRadius: 28, padding: 'clamp(24px,4vw,56px)', display: 'flex', flexWrap: 'wrap', gap: 'clamp(32px,4vw,56px)'}}>
          <aside style={{flex: '1 1 260px', maxWidth: 360, display: 'flex', flexDirection: 'column', gap: 24}}>
            <div>
              <h3 style={{margin: 0, fontSize: 'clamp(36px,4vw,52px)', lineHeight: 1, fontWeight: 800, letterSpacing: '-0.035em', color: C.dark}}>{kratkyNazev(bylinka.nazev)}</h3>
              <div style={{marginTop: 10, fontSize: 16, fontWeight: 300, fontStyle: 'italic', color: MUTED}}>{bylinka.latinsky}</div>
            </div>
            {rady.map(([nadpis, text]) => (
              <div key={nadpis} style={{display: 'flex', flexDirection: 'column', gap: 6}}>
                <div style={{fontSize: 16, fontWeight: 700, color: GREEN_TEXT}}>{nadpis}</div>
                <div style={{fontSize: 16, lineHeight: 1.65}}>{text}</div>
              </div>
            ))}
          </aside>

          <div style={{flex: '999 1 480px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 28}}>
            {recept ? (
              <>
                <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12}}>
                  {k.recepty.map((rc, ri) => {
                    const on = rc === recept
                    return (
                      <button key={rc.t} type="button" aria-pressed={on} onClick={() => setStav({p, i, r: ri})} style={{
                        textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit', borderRadius: 20, padding: '16px 22px', transition: 'all .3s',
                        background: on ? C.dark : 'transparent', color: on ? C.cream : C.ink,
                        border: `1px solid ${on ? C.dark : 'rgba(15,36,32,0.25)'}`,
                      }}>
                        <span style={{display: 'block', fontSize: 13, fontWeight: 500, color: on ? 'rgba(247,242,232,0.75)' : MUTED}}>{T.cats[rc.cat]}</span>
                        <span style={{display: 'block', marginTop: 4, fontSize: 17, fontWeight: 700}}>{rc.t}</span>
                      </button>
                    )
                  })}
                </div>
                <div>
                  <h4 style={{margin: 0, fontSize: 'clamp(28px,3.2vw,44px)', lineHeight: 1.05, fontWeight: 800, letterSpacing: '-0.03em', color: C.dark}}>{recept.t}</h4>
                  <div style={{marginTop: 10, fontSize: 16, fontWeight: 600, color: ORANGE_TEXT}}>{recept.cas}, {recept.y}</div>
                </div>
                <div style={{display: 'flex', flexWrap: 'wrap', gap: 'clamp(28px,4vw,48px)'}}>
                  <div style={{flex: '1 1 220px'}}>
                    <div style={{fontSize: 16, fontWeight: 700, paddingBottom: 8}}>{T.ing}</div>
                    {recept.i.map(([nazev, mnozstvi]) => (
                      <div key={nazev} style={{display: 'flex', justifyContent: 'space-between', gap: 16, padding: '12px 0', borderBottom: '1px solid rgba(15,36,32,0.12)', fontSize: 16}}>
                        <span>{nazev}</span><span style={{color: MUTED, textAlign: 'right'}}>{mnozstvi}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{flex: '1.4 1 280px'}}>
                  <div style={{fontSize: 16, fontWeight: 700, paddingBottom: 8}}>{T.steps}</div>
                  <ol style={{listStyle: 'none', margin: 0, padding: 0}}>
                    {recept.s.map((krok, ki) => (
                      <li key={ki} style={{display: 'flex', gap: 20, padding: '10px 0', fontSize: 16, lineHeight: 1.65}}>
                        <span style={{flex: 'none', width: 20, fontSize: 26, lineHeight: 1, fontWeight: 800, color: C.green}}>{ki + 1}</span>
                        <span>{krok}</span>
                      </li>
                    ))}
                  </ol>
                  </div>
                </div>
                <div style={{background: C.creamDark, borderRadius: 16, padding: '16px 20px', fontSize: 15, lineHeight: 1.6}}>
                  <b style={{fontWeight: 700, color: ORANGE_TEXT}}>{T.tip}</b> {recept.tip}
                </div>
              </>
            ) : (
              <div style={{display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 560}}>
                <h4 style={{margin: 0, fontSize: 32, lineHeight: 1.1, fontWeight: 800, letterSpacing: '-0.03em', color: C.dark}}>{T.nonfood}</h4>
                <p style={{margin: 0, fontSize: 16, lineHeight: 1.7}}>{bylinka.upozorneni}</p>
              </div>
            )}
          </div>
        </article>

        <footer style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 32}}>
          <p style={{margin: 0, maxWidth: 620, fontSize: 16, lineHeight: 1.7, color: 'rgba(247,242,232,0.8)'}}>{T.safety}</p>
          <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
            <div style={{fontSize: 20, fontWeight: 700}}>{T.ownTitle}</div>
            <a href={`mailto:info@czechhorizons.eu?subject=${encodeURIComponent(T.ownSubject)}`} style={{color: C.yellow, fontWeight: 700, fontSize: 16, textUnderlineOffset: 4}}>{T.ownLink}</a>
          </div>
        </footer>
      </div>
      <div aria-hidden="true" style={{height: 4, background: `linear-gradient(90deg, ${C.orange}, ${C.yellow}, ${C.green}, ${C.teal})`}} />
    </section>
  )
}
