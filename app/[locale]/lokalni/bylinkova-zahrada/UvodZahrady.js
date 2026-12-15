'use client'
import {C} from '@/app/components/Colors'
import {kucharkaBylinky} from './kucharka-data'
import {kresba} from './kucharka-kresby'

// Čísla truhlíků tak, jak jsou označené na zahrádce (pořadí odpovídá TRUHLIKY)
export const CISLA_TRUHLIKU = [2, 4, 6, 1, 3, 5]

// Silueta bylinky na dlaždici podle čísla truhlíku
const SILUETA = {1: 'levandule', 2: 'petrzel', 3: 'mata', 4: 'bazalka', 5: 'salvej', 6: 'pazitka'}
// Akcentní barvy, na kterých je lépe čitelný tmavý text
const SVETLE_AKCENTY = [C.yellow, C.orange, '#c9793a']
const MUTED = '#5c6963'
const GREEN_TEXT = '#2f7a33'

const pad2 = (n) => String(n).padStart(2, '0')
const rgba = (hex, a) => `rgba(${[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(',')},${a})`

function Silueta({id, barva}) {
  const a = kresba(id)
  return (
    <svg className="uvod-silueta" viewBox={a.box} preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      {a.strokes.map((s, k) => <path key={`s${k}`} d={s.d} stroke={barva} strokeWidth={s.w} strokeLinecap="round" fill="none" />)}
      {a.leaves.map((l, k) => <path key={`l${k}`} d={l.d} transform={l.t} fill={barva} />)}
      {a.dots.map((d, k) => <circle key={`d${k}`} cx={d.cx} cy={d.cy} r={d.r} fill={barva} />)}
    </svg>
  )
}

export function UvodZahrady({truhliky, isEN, T, selectedIdx, onSelect, onHerbClick}) {
  const poradi = truhliky.map((t, i) => ({t, i, cislo: CISLA_TRUHLIKU[i] ?? i + 1})).sort((a, b) => a.cislo - b.cislo)
  const vybrany = truhliky[selectedIdx] ?? null
  const bylinky = vybrany
    ? vybrany.bylinky.map((b) => ({b, recepty: kucharkaBylinky(b.latinsky, isEN).recepty.length}))
    : []
  const sRecepty = bylinky.filter((x) => x.recepty).length

  return (
    <section id="zahon" style={{background: C.cream, padding: 'clamp(120px,14vw,180px) clamp(24px,5vw,80px) clamp(64px,8vw,100px)'}}>
      <style>{`
        .uvod-dlazdice { transition: transform .3s, background .3s, color .3s; }
        .uvod-dlazdice:hover { transform: translateY(-4px); }
        .uvod-dlazdice:focus-visible { outline: 3px solid ${C.orange}; outline-offset: 3px; }
        .uvod-silueta { position: absolute; right: 12px; bottom: 0; width: 170px; height: 200px; display: block; pointer-events: none; }
        .uvod-bylina:hover .uvod-bylina-nazev { color: ${GREEN_TEXT}; }
        @media (max-width: 640px) {
          .uvod-mrizka { grid-template-columns: 1fr 1fr !important; gap: 10px !important; }
          .uvod-dlazdice { height: 150px !important; padding: 16px 16px !important; border-radius: 20px !important; }
          .uvod-silueta { right: 4px; width: 80px; height: 110px; opacity: 0.5; }
          .uvod-nazev { font-size: 16px !important; }
          .uvod-text { max-width: 100% !important; }
        }
      `}</style>
      <div style={{maxWidth: 1400, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 'clamp(40px,5vw,56px)'}}>

        <header style={{display: 'flex', flexDirection: 'column', gap: 'clamp(20px,2.5vw,28px)'}}>
          <div style={{fontSize: 'clamp(11px,0.85vw,14px)', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 700, color: '#1d6b5e'}}>
            <span style={{color: C.orange}}>❋</span> {T.heroLabel}
          </div>
          <h1 style={{margin: 0, fontSize: 'clamp(44px,7vw,104px)', lineHeight: 0.92, fontWeight: 800, letterSpacing: '-0.04em', color: C.dark}}>
            {T.heroH1a} <span style={{fontWeight: 300, fontStyle: 'italic', color: GREEN_TEXT}}>{T.heroH1b}</span>
          </h1>
          <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 28}}>
            <p style={{margin: 0, maxWidth: 560, fontSize: 'clamp(16px,1.3vw,20px)', lineHeight: 1.6, color: '#3d4a45'}}>{T.heroDesc}</p>
            <div style={{display: 'flex', flexWrap: 'wrap', gap: 12}}>
              <a href="#kucharka" style={{display: 'inline-flex', alignItems: 'center', height: 52, padding: '0 28px', borderRadius: 999, background: C.dark, color: C.cream, fontSize: 15, fontWeight: 700, textDecoration: 'none'}}>
                {T.heroRecipesCta}
              </a>
              <a href="#mapa" style={{display: 'inline-flex', alignItems: 'center', height: 52, padding: '0 28px', borderRadius: 999, border: '1px solid rgba(15,36,32,0.2)', color: C.dark, fontSize: 15, fontWeight: 700, textDecoration: 'none'}}>
                {T.heroFindUs}
              </a>
            </div>
          </div>
        </header>

        <div className="uvod-mrizka" style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))', gap: 16}}>
          {poradi.map(({t, i, cislo}) => {
            const on = i === selectedIdx
            const akcent = t.barvaHex
            return (
              <button key={t.id} type="button" className="uvod-dlazdice" aria-pressed={on} onClick={() => onSelect(i)} style={{
                position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                height: 240, padding: '28px 30px', boxSizing: 'border-box', border: 0, borderRadius: 28, cursor: 'pointer',
                fontFamily: 'inherit', textAlign: 'left',
                background: on ? C.dark : C.creamDark, color: on ? C.cream : C.dark,
                transform: on ? 'translateY(-6px)' : undefined,
              }}>
                <Silueta id={SILUETA[cislo] ?? 'mata'} barva={rgba(akcent, on ? 0.75 : 0.45)} />
                <span style={{position: 'relative', alignSelf: 'flex-start', fontSize: 14, fontWeight: 800, padding: '6px 12px', borderRadius: 999, background: akcent, color: SVETLE_AKCENTY.includes(akcent) ? C.ink : C.cream}}>
                  {pad2(cislo)}
                </span>
                <span className="uvod-text" style={{position: 'relative', display: 'flex', flexDirection: 'column', gap: 4, maxWidth: '62%'}}>
                  <span className="uvod-nazev" style={{fontSize: 'clamp(22px,2vw,28px)', lineHeight: 1.08, fontWeight: 800, letterSpacing: '-0.02em'}}>{t.nazev}</span>
                  <span style={{fontSize: 15, opacity: 0.75}}>{T.herbs(t.bylinky.length)}</span>
                </span>
              </button>
            )
          })}
        </div>

        {vybrany && (
          <div style={{display: 'flex', flexDirection: 'column', gap: 20}}>
            <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', gap: 12, borderBottom: `2px solid ${vybrany.barvaHex}`, paddingBottom: 16}}>
              <h2 style={{margin: 0, fontSize: 'clamp(26px,2.4vw,32px)', lineHeight: 1.1, fontWeight: 800, letterSpacing: '-0.03em', color: C.dark}}>{vybrany.nazev}</h2>
              <span style={{fontSize: 16, color: MUTED}}>
                {T.herbs(vybrany.bylinky.length)}{sRecepty ? `, ${T.withRecipes(sRecepty)}` : ''}
              </span>
            </div>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '8px 32px'}}>
              {bylinky.map(({b, recepty}) => (
                <button key={b.nazev} type="button" className="uvod-bylina" onClick={() => onHerbClick(b)} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, textAlign: 'left', background: 'transparent',
                  border: 0, borderBottom: '1px solid rgba(15,36,32,0.08)', padding: '14px 0', cursor: 'pointer', fontFamily: 'inherit', color: C.ink,
                }}>
                  <span>
                    <span className="uvod-bylina-nazev" style={{display: 'block', fontSize: 16, fontWeight: 700, transition: 'color .2s'}}>{b.nazev}</span>
                    <span style={{display: 'block', fontSize: 13, fontStyle: 'italic', fontWeight: 300, color: MUTED}}>{b.latinsky}</span>
                  </span>
                  {recepty > 0 && <span style={{flex: 'none', fontSize: 13, fontWeight: 600, color: GREEN_TEXT}}>{T.recipesCount(recepty)}</span>}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
