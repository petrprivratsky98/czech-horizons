'use client'
import {createContext, useContext} from 'react'
import {C} from '@/app/components/Colors'

// ─── Barevné tóny sekcí ──────────────────────────────────────────────────────
// Každá sekce má jeden tón; všechny prvky uvnitř berou barvy z něj.

const SVETLY = {
  dark: false,
  heading: C.dark, text: C.ink, body: '#3d4a45', muted: '#5c6963',
  line: 'rgba(15,36,32,0.12)', italic: '#2f7a33', label: '#1d6b5e', num: '#a9531a',
  primaryBg: C.dark, primaryText: C.cream,
  secondaryBorder: 'rgba(15,36,32,0.22)', secondaryText: C.dark,
  inputBg: 'rgba(255,255,255,0.55)', inputBorder: 'rgba(15,36,32,0.16)',
}

export const TONY = {
  krem: {...SVETLY, bg: C.cream, card: C.creamDark},
  pisek: {...SVETLY, bg: C.creamDark, card: C.cream},
  tma: {
    dark: true, bg: C.dark, card: 'rgba(247,242,232,0.07)',
    heading: C.cream, text: C.cream, body: 'rgba(247,242,232,0.82)', muted: 'rgba(247,242,232,0.6)',
    line: 'rgba(247,242,232,0.16)', italic: '#9fd4a2', label: C.yellow, num: C.yellow,
    primaryBg: C.yellow, primaryText: C.ink,
    secondaryBorder: 'rgba(247,242,232,0.3)', secondaryText: C.cream,
    inputBg: 'rgba(247,242,232,0.06)', inputBorder: 'rgba(247,242,232,0.18)',
  },
}

// ─── Varianty celé stránky ───────────────────────────────────────────────────
// sloty: tón každé sekce; hlavicka: rozvržení nadpisu; obal: plné sekce nebo bloky

export const VARIANTY = {
  a: {
    nazev: 'A — Sloupce',
    vzor: 'sloupce', obal: 'plny', hlavicka: 'split',
    sloty: {uvod: 'krem', o: 'pisek', mapa: 'krem', podpora: 'pisek', zapojte: 'tma', akce: 'krem', zakulisi: 'pisek', eu: 'krem'},
  },
  b: {
    nazev: 'B — Karty',
    vzor: 'karty', obal: 'plny', hlavicka: 'split',
    sloty: {uvod: 'krem', o: 'pisek', mapa: 'krem', podpora: 'pisek', zapojte: 'tma', akce: 'krem', zakulisi: 'pisek', eu: 'krem'},
  },
  c: {
    nazev: 'C — Panely',
    vzor: 'panely', obal: 'bloky', hlavicka: 'split',
    sloty: {uvod: 'krem', o: 'krem', mapa: 'krem', podpora: 'krem', zapojte: 'tma', akce: 'krem', zakulisi: 'krem', eu: 'krem'},
  },
}

const DesignContext = createContext({v: VARIANTY.a, ton: TONY.krem})
export const useDesign = () => useContext(DesignContext)

export function DesignProvider({varianta, children}) {
  return <DesignContext.Provider value={{v: VARIANTY[varianta] ?? VARIANTY.a, ton: TONY.krem}}>{children}</DesignContext.Provider>
}

// ─── Společné prvky ──────────────────────────────────────────────────────────

export const PAD_X = 'clamp(24px,5vw,80px)'
export const RADIUS = 28
export const MEZERA = 'clamp(40px,5vw,64px)'

export const GLOBAL_CSS = `
  .ds-btn { transition: transform .2s, background .2s, opacity .2s; }
  .ds-btn:hover { transform: translateY(-2px); }
  .ds-btn:focus-visible, .ds-focus:focus-visible { outline: 3px solid ${C.orange}; outline-offset: 3px; }
  .ds-split { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1fr); gap: clamp(32px,5vw,80px); }
  .ds-hlavicka-split { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1fr); gap: clamp(20px,4vw,48px); align-items: end; }
  .ds-hlavicka-lista { display: grid; grid-template-columns: 220px minmax(0,1fr); gap: clamp(20px,4vw,48px); align-items: start; }
  .ds-odsazeni-lista { padding-left: calc(220px + clamp(20px,4vw,48px)); }
  @media (max-width: 900px) {
    .ds-split, .ds-hlavicka-split, .ds-hlavicka-lista { grid-template-columns: 1fr !important; }
    .ds-odsazeni-lista { padding-left: 0; }
    .ds-lead { justify-self: start !important; }
  }
`

/** Sekce: pozadí podle tónu slotu, jednotné odsazení; ve variantě „bloky“ zaoblený blok. */
export function Sekce({slot, id, children, uvod = false, maly = false}) {
  const {v} = useDesign()
  const ton = TONY[v.sloty[slot]] ?? TONY.krem
  const bloky = v.obal === 'bloky'
  const padY = maly ? 'clamp(40px,5vw,64px)' : 'clamp(72px,9vw,120px)'
  const padTop = uvod ? (bloky ? 'clamp(48px,6vw,80px)' : 'clamp(130px,14vw,170px)') : padY
  return (
    <DesignContext.Provider value={{v, ton}}>
      <section id={id} style={{
        background: ton.bg, color: ton.text,
        padding: `${padTop} ${PAD_X} ${padY}`,
        borderRadius: bloky ? 40 : 0,
        scrollMarginTop: 80,
      }}>
        <div style={{maxWidth: 1400, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: MEZERA}}>
          {children}
        </div>
      </section>
    </DesignContext.Provider>
  )
}

/** Obal stránky: ve variantě „bloky“ podklad s mezerami mezi sekcemi. */
export function Stranka({children}) {
  const {v} = useDesign()
  if (v.obal !== 'bloky') return <main>{children}</main>
  return (
    <main style={{background: C.creamDark, padding: `clamp(96px,10vw,120px) clamp(8px,1vw,14px) clamp(8px,1vw,14px)`, display: 'flex', flexDirection: 'column', gap: 'clamp(8px,1vw,14px)'}}>
      {children}
    </main>
  )
}

export function Stitek({children}) {
  const {ton} = useDesign()
  return (
    <div style={{fontSize: 13, letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 700, color: ton.label}}>
      <span style={{color: C.orange}}>❋</span> {children}
    </div>
  )
}

export function Nadpis({a, b, h1 = false, zalomit = true}) {
  const {ton} = useDesign()
  const Tag = h1 ? 'h1' : 'h2'
  return (
    <Tag style={{
      margin: 0, color: ton.heading, fontWeight: 800, letterSpacing: '-0.04em',
      fontSize: h1 ? 'clamp(44px,7vw,104px)' : 'clamp(40px,5vw,72px)', lineHeight: h1 ? 0.92 : 1,
    }}>
      {a}{zalomit ? <br /> : ' '}{b && <span style={{fontWeight: 300, fontStyle: 'italic', color: ton.italic}}>{b}</span>}
    </Tag>
  )
}

export function Lead({children, style}) {
  const {ton} = useDesign()
  return <p className="ds-lead" style={{margin: 0, maxWidth: 580, fontSize: 'clamp(16px,1.3vw,19px)', lineHeight: 1.65, color: ton.body, ...style}}>{children}</p>
}

/** Hlavička sekce ve třech rozvrženích podle varianty. */
export function Hlavicka({cislo, stitek, a, b, lead, h1 = false, akce}) {
  const {v, ton} = useDesign()
  const text = cislo ? `${cislo} — ${stitek}` : stitek
  if (v.hlavicka === 'lista' && !h1) {
    return (
      <header className="ds-hlavicka-lista">
        <div style={{display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 10}}>
          <span style={{fontSize: 'clamp(40px,4vw,56px)', lineHeight: 1, fontWeight: 300, letterSpacing: '-0.03em', color: ton.num}}>{cislo}</span>
          <span style={{fontSize: 13, letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 700, color: ton.label}}><span style={{color: C.orange}}>❋</span> {stitek}</span>
        </div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 24}}>
          <Nadpis a={a} b={b} />
          {lead && <Lead style={{maxWidth: 680}}>{lead}</Lead>}
          {akce}
        </div>
      </header>
    )
  }
  if (h1) {
    return (
      <header style={{display: 'flex', flexDirection: 'column', gap: 'clamp(20px,2.5vw,28px)'}}>
        <Stitek>{text}</Stitek>
        <Nadpis a={a} b={b} h1 zalomit={false} />
        <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 28}}>
          {lead && <Lead style={{maxWidth: 600}}>{lead}</Lead>}
          {akce}
        </div>
      </header>
    )
  }
  return (
    <header className="ds-hlavicka-split">
      <div style={{display: 'flex', flexDirection: 'column', gap: 'clamp(20px,2.5vw,24px)'}}>
        <Stitek>{text}</Stitek>
        <Nadpis a={a} b={b} />
      </div>
      <div style={{display: 'flex', flexDirection: 'column', gap: 24, justifySelf: 'end', maxWidth: 580}} className="ds-lead">
        {lead && <Lead>{lead}</Lead>}
        {akce}
      </div>
    </header>
  )
}

/** Obsah, který se ve variantě „lista“ zarovná pod nadpis. */
export function Telo({children, style}) {
  const {v} = useDesign()
  return <div className={v.hlavicka === 'lista' ? 'ds-odsazeni-lista' : undefined} style={style}>{children}</div>
}

export function Tlacitko({href, onClick, sekundarni = false, externi = false, children, type = 'button', disabled}) {
  const {ton} = useDesign()
  const style = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box',
    height: 52, padding: '0 28px', borderRadius: 999, fontFamily: 'inherit', fontSize: 15, fontWeight: 700,
    textDecoration: 'none', cursor: disabled ? 'default' : 'pointer', opacity: disabled ? 0.6 : 1,
    background: sekundarni ? 'transparent' : ton.primaryBg, color: sekundarni ? ton.secondaryText : ton.primaryText,
    border: sekundarni ? `1px solid ${ton.secondaryBorder}` : 0,
  }
  if (href) return <a className="ds-btn" href={href} style={style} {...(externi ? {target: '_blank', rel: 'noopener noreferrer'} : {})}>{children}</a>
  return <button className="ds-btn" type={type} onClick={onClick} disabled={disabled} style={style}>{children}</button>
}

export function Karta({children, style, ...rest}) {
  const {ton} = useDesign()
  return <div style={{background: ton.card, borderRadius: RADIUS, padding: 'clamp(24px,3vw,36px)', ...style}} {...rest}>{children}</div>
}

/** Řádek „klíč — hodnota“ s linkou, používá se pro adresu, účet, pěstování. */
export function Radek({k, children, sirka = 120}) {
  const {ton} = useDesign()
  return (
    <div style={{display: 'flex', gap: 16, padding: '14px 0', borderBottom: `1px solid ${ton.line}`, fontSize: 16, lineHeight: 1.5}}>
      <span style={{flex: 'none', width: sirka, color: ton.muted}}>{k}</span>
      <span style={{color: ton.text, fontWeight: 500}}>{children}</span>
    </div>
  )
}
