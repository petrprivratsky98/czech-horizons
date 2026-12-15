'use client'
import {useState} from 'react'
import {C} from '@/app/components/Colors'
import {Sekce, Stitek, Nadpis, Lead, Hlavicka, Tlacitko, useDesign} from './design'
import {MediaKresba, MediaMapa, MediaQR, MediaFormular, MediaRezKarta} from './media'

// Každá sekce pod úvodem se vykreslí jedním ze tří vzorů. Všechny vzory
// pracují se stejnými daty: hlavička, položky ve skupinách a jedno médium.

const pad2 = (n) => String(n).padStart(2, '0')

function Media({s, texty, aktivni, setAktivni}) {
  switch (s.media) {
    case 'kresba': return <MediaKresba />
    case 'mapa': return <MediaMapa titulek={s.mapaTitulek} />
    case 'qr': return <MediaQR T={s} />
    case 'formular': return <MediaFormular T={texty.formular} />
    case 'rez': return <MediaRezKarta sel={aktivni < 6 ? aktivni : -1} onSel={setAktivni} label={s.rezTitulek} />
    default: return null
  }
}

function Akce({s}) {
  if (!s.cta) return null
  return (
    <div style={{display: 'flex', flexWrap: 'wrap', gap: 12}}>
      {s.cta.map((c, i) => <Tlacitko key={c.href} href={c.href} externi sekundarni={i > 0}>{c.text}</Tlacitko>)}
    </div>
  )
}

/** Skupiny s globálním indexem položek (kvůli propojení s médiem). */
function sIndexy(skupiny) {
  let n = 0
  return skupiny.map((g) => ({...g, polozky: g.polozky.map((p, i) => ({...p, gi: n++, cislo: pad2(i + 1)}))}))
}

function NazevSkupiny({children}) {
  const {ton} = useDesign()
  if (!children) return null
  return <h3 style={{margin: 0, fontSize: 15, fontWeight: 700, color: ton.muted}}>{children}</h3>
}

// Akcentní barvy položek: na světlém pozadí tmavší odstín kvůli čitelnosti
const NA_SVETLE = {[C.orange]: '#a9531a', [C.green]: '#2f7a33', [C.teal]: '#1d6b5e', [C.yellow]: '#9a6a00'}

function Cislo({p}) {
  const {ton} = useDesign()
  const barva = p.c ? (ton.dark ? p.c : NA_SVETLE[p.c] ?? p.c) : ton.num
  return <span style={{flex: 'none', width: 32, fontSize: 15, fontWeight: 800, color: barva}}>{p.cislo}</span>
}

function StitekPolozky({p}) {
  const {ton} = useDesign()
  if (!p.stitek) return null
  return <span style={{flex: 'none', alignSelf: 'flex-start', fontSize: 13, fontWeight: 700, padding: '5px 12px', borderRadius: 999, background: ton.card, color: ton.muted}}>{p.stitek}</span>
}

function useAktivni(s) {
  return useState(s.vychozi ?? 0)
}

// ─── A: Sloupce ──────────────────────────────────────────────────────────────
// Vlevo přilepená hlavička, vpravo médium a položky jako číslované řádky.

export function SekceSloupce({s, texty}) {
  const [aktivni, setAktivni] = useAktivni(s)
  const skupiny = sIndexy(s.skupiny)
  return (
    <Sekce slot={s.slot} id={s.id}>
      <div className="vz-sloupce">
        <div className="vz-lepit" style={{display: 'flex', flexDirection: 'column', gap: 24}}>
          <Stitek>{s.cislo} — {s.stitek}</Stitek>
          <Nadpis a={s.a} b={s.b} />
          {s.lead && <Lead>{s.lead}</Lead>}
          <Akce s={s} />
        </div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 'clamp(32px,4vw,48px)', minWidth: 0}}>
          {s.media && <div style={{minHeight: s.media === 'mapa' ? 380 : undefined}}><Media s={s} texty={texty} aktivni={aktivni} setAktivni={setAktivni} /></div>}
          {skupiny.map((g) => (
            <div key={g.nazev ?? 'x'} style={{display: 'flex', flexDirection: 'column', gap: 12}}>
              <NazevSkupiny>{g.nazev}</NazevSkupiny>
              <RadkySeznam s={s} polozky={g.polozky} aktivni={aktivni} setAktivni={setAktivni} />
            </div>
          ))}
        </div>
      </div>
    </Sekce>
  )
}

function RadkySeznam({s, polozky, aktivni, setAktivni}) {
  const {ton} = useDesign()
  return (
    <ol style={{listStyle: 'none', margin: 0, padding: 0, borderTop: `1px solid ${ton.line}`}}>
      {polozky.map((p) => {
        const klik = s.interaktivni && p.gi < 6
        const on = klik && p.gi === aktivni
        const obsah = (
          <>
            <Cislo p={p} />
            <span style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 6}}>
              <span style={{fontSize: 18, fontWeight: 700, color: ton.heading}}>{p.t}</span>
              {p.x && <span style={{fontSize: 15, lineHeight: 1.65, color: ton.body}}>{p.x}</span>}
            </span>
            <StitekPolozky p={p} />
          </>
        )
        const styl = {display: 'flex', gap: 16, padding: '20px 0', borderBottom: `1px solid ${ton.line}`}
        return (
          <li key={p.klic ?? p.t}>
            {klik ? (
              <button type="button" className="ds-focus" aria-pressed={on} onClick={() => setAktivni(p.gi)} style={{...styl, width: '100%', textAlign: 'left', border: 0, borderBottom: styl.borderBottom, background: on ? ton.card : 'transparent', borderRadius: on ? 16 : 0, padding: on ? '20px 16px' : '20px 0', cursor: 'pointer', fontFamily: 'inherit', transition: 'all .2s'}}>{obsah}</button>
            ) : <div style={styl}>{obsah}</div>}
          </li>
        )
      })}
    </ol>
  )
}

// ─── B: Karty ────────────────────────────────────────────────────────────────
// Hlavička nahoře, pod ní jedna mřížka stejných karet; médium je široká karta.

export function SekceKarty(props) {
  return <Sekce slot={props.s.slot} id={props.s.id}><SekceKartyObsah {...props} /></Sekce>
}

function SekceKartyObsah({s, texty}) {
  const {ton} = useDesign()
  const [aktivni, setAktivni] = useAktivni(s)
  const skupiny = sIndexy(s.skupiny)
  return (
    <>
      <Hlavicka cislo={s.cislo} stitek={s.stitek} a={s.a} b={s.b} lead={s.lead} akce={<Akce s={s} />} />
      <div className="vz-karty">
        {s.media && <div className="vz-karta-media"><Media s={s} texty={texty} aktivni={aktivni} setAktivni={setAktivni} /></div>}
        {skupiny.map((g) => [
          g.nazev && <div key={`n-${g.nazev}`} style={{gridColumn: '1 / -1', paddingTop: 16}}><NazevSkupiny>{g.nazev}</NazevSkupiny></div>,
          ...g.polozky.map((p) => {
            const klik = s.interaktivni && p.gi < 6
            const on = klik && p.gi === aktivni
            const Tag = klik ? 'button' : 'div'
            return (
              <Tag key={p.klic ?? p.t} {...(klik ? {type: 'button', onClick: () => setAktivni(p.gi), 'aria-pressed': on, className: 'ds-focus'} : {})} style={{
                display: 'flex', flexDirection: 'column', gap: 12, textAlign: 'left', fontFamily: 'inherit', cursor: klik ? 'pointer' : 'default',
                background: ton.card, borderRadius: 22, padding: 'clamp(22px,2.5vw,30px)', minHeight: 180, boxSizing: 'border-box',
                border: on ? `2px solid ${p.c ?? C.orange}` : '2px solid transparent', transition: 'border-color .2s',
              }}>
                <span style={{display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center'}}>
                  <span style={{display: 'inline-flex', alignItems: 'center', height: 30, padding: '0 12px', borderRadius: 999, fontSize: 13, fontWeight: 800, background: p.c ?? (ton.dark ? C.yellow : C.dark), color: p.c || ton.dark ? C.ink : C.cream}}>{p.cislo}</span>
                  <StitekPolozky p={p} />
                </span>
                <span style={{fontSize: 19, fontWeight: 700, letterSpacing: '-0.01em', color: ton.heading, marginTop: 6}}>{p.t}</span>
                {p.x && <span style={{fontSize: 15, lineHeight: 1.65, color: ton.body}}>{p.x}</span>}
              </Tag>
            )
          }),
        ])}
      </div>
    </>
  )
}

// ─── C: Panely ───────────────────────────────────────────────────────────────
// Každá sekce je jeden panel: vlevo hlavička a rozbalovací seznam, vpravo médium.

export function SekcePanely(props) {
  return <Sekce slot={props.s.slot} id={props.s.id}><SekcePanelyObsah {...props} /></Sekce>
}

function SekcePanelyObsah({s, texty}) {
  const {ton} = useDesign()
  const [aktivni, setAktivni] = useAktivni(s)
  const skupiny = sIndexy(s.skupiny)
  return (
    <>
      <div className={s.media ? 'vz-panel' : undefined} style={{display: 'grid', gap: 'clamp(32px,5vw,72px)'}}>
        <div style={{display: 'flex', flexDirection: 'column', gap: 'clamp(28px,3vw,40px)', minWidth: 0}}>
          <div style={{display: 'flex', flexDirection: 'column', gap: 24}}>
            <Stitek>{s.cislo} — {s.stitek}</Stitek>
            <Nadpis a={s.a} b={s.b} />
            {s.lead && <Lead>{s.lead}</Lead>}
            <Akce s={s} />
          </div>
          {skupiny.map((g) => (
            <div key={g.nazev ?? 'x'} style={{display: 'flex', flexDirection: 'column', gap: 8}}>
              <NazevSkupiny>{g.nazev}</NazevSkupiny>
              <ul style={{listStyle: 'none', margin: 0, padding: 0, borderTop: `1px solid ${ton.line}`}}>
                {g.polozky.map((p) => {
                  const on = p.gi === aktivni
                  return (
                    <li key={p.klic ?? p.t} style={{borderBottom: `1px solid ${ton.line}`}}>
                      <button type="button" className="ds-focus" aria-expanded={on} onClick={() => setAktivni(on && !s.interaktivni ? -1 : p.gi)} style={{
                        display: 'flex', gap: 16, alignItems: 'center', width: '100%', padding: '18px 0', border: 0, background: 'transparent',
                        cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left', color: ton.heading,
                      }}>
                        <Cislo p={p} />
                        <span style={{flex: 1, fontSize: 18, fontWeight: 700}}>{p.t}</span>
                        <StitekPolozky p={p} />
                        <span aria-hidden="true" style={{flex: 'none', width: 28, height: 28, borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, lineHeight: 1, background: on ? (p.c ?? C.orange) : ton.card, color: on ? C.ink : ton.heading, transition: 'all .2s'}}>{on ? '−' : '+'}</span>
                      </button>
                      {on && p.x && <p style={{margin: 0, padding: '0 44px 20px 48px', fontSize: 15, lineHeight: 1.65, color: ton.body}}>{p.x}</p>}
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
        {s.media && (
          <div className="vz-lepit" style={{minHeight: 420}}>
            <Media s={s} texty={texty} aktivni={aktivni} setAktivni={setAktivni} />
          </div>
        )}
      </div>
    </>
  )
}

export const VZORY_CSS = `
  .vz-sloupce { display: grid; grid-template-columns: minmax(0,5fr) minmax(0,7fr); gap: clamp(40px,6vw,96px); align-items: start; }
  .vz-lepit { position: sticky; top: 110px; align-self: start; }
  .vz-karty { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 16px; }
  .vz-karta-media { grid-column: 1 / -1; min-height: 360px; }
  .vz-panel { grid-template-columns: minmax(0,1fr) minmax(0,1fr); align-items: start; }
  @media (max-width: 900px) {
    .vz-sloupce, .vz-panel { grid-template-columns: 1fr !important; }
    .vz-karty { grid-template-columns: 1fr 1fr; }
    .vz-karta-media { grid-column: 1 / -1; grid-row: auto; }
    .vz-lepit { position: static; }
  }
  @media (max-width: 600px) { .vz-karty { grid-template-columns: 1fr; } }
`

export const VZORY = {sloupce: SekceSloupce, karty: SekceKarty, panely: SekcePanely}
