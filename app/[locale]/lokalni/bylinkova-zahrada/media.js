'use client'
import {useState} from 'react'
import Image from 'next/image'
import {C} from '@/app/components/Colors'
import {kresba} from './kucharka-kresby'
import {Tlacitko, useDesign} from './design'

// ─── Ilustrace: malý truhlík s bylinkami (stejný styl jako kuchařka) ─────────

const KRESBY = ['levandule', 'bazalka', 'mata', 'petrzel', 'salvej', 'pazitka']
const HUE = [0, -12, 8, -6, 14, -10]

export function MediaKresba() {
  return (
    <div style={{borderRadius: 22, overflow: 'hidden', background: '#132f2c', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', height: '100%', minHeight: 300}}>
      <div style={{display: 'grid', gridTemplateColumns: `repeat(${KRESBY.length}, minmax(0,1fr))`, padding: '32px 12px 0', alignItems: 'end'}}>
        {KRESBY.map((id, i) => {
          const a = kresba(id)
          const [x, , w] = a.box.split(' ').map(Number)
          return (
            <svg key={id} viewBox={a.box} preserveAspectRatio="xMidYMax meet" width="100%" height="170" aria-hidden="true" style={{display: 'block', filter: `hue-rotate(${HUE[i]}deg)`}}>
              <g transform={i % 2 ? `translate(${2 * x + w} 0) scale(-1 1)` : undefined}>
                {a.strokes.map((s, k) => <path key={`s${k}`} d={s.d} stroke={s.c} strokeWidth={s.w} strokeLinecap="round" fill="none" />)}
                {a.leaves.map((l, k) => <g key={`l${k}`} transform={l.t}><path d={l.d} fill={l.c} /><path d={l.rib} stroke={l.rc} strokeWidth="0.7" fill="none" /></g>)}
                {a.dots.map((d, k) => <circle key={`d${k}`} cx={d.cx} cy={d.cy} r={d.r} fill={d.c} />)}
              </g>
            </svg>
          )
        })}
      </div>
      <div style={{height: 16, background: '#3d2614'}} />
      <div style={{height: 56, background: '#7a4e27'}} />
    </div>
  )
}

// ─── Mapa ────────────────────────────────────────────────────────────────────

export function MediaMapa({titulek}) {
  const {ton} = useDesign()
  return (
    <div style={{borderRadius: 22, overflow: 'hidden', background: ton.card, height: '100%', minHeight: 360}}>
      <iframe
        title={titulek}
        src="https://www.openstreetmap.org/export/embed.html?bbox=14.368722%2C50.102083%2C14.374722%2C50.106083&layer=mapnik&marker=50.104083%2C14.371722"
        width="100%" height="100%" style={{border: 'none', display: 'block', minHeight: 360}} loading="lazy"
      />
    </div>
  )
}

// ─── QR platba ───────────────────────────────────────────────────────────────

export function MediaQR({T}) {
  const {ton} = useDesign()
  return (
    <div style={{borderRadius: 22, background: ton.card, padding: 'clamp(24px,3vw,36px)', display: 'flex', flexWrap: 'wrap', gap: 'clamp(20px,3vw,32px)', alignItems: 'center', height: '100%', boxSizing: 'border-box'}}>
      <div style={{position: 'relative', flex: '0 0 auto', width: 'min(100%, 220px)', aspectRatio: '1/1', borderRadius: 18, overflow: 'hidden', background: '#fff'}}>
        <Image src="/zahradka-qr-platba.jpg" alt={T.qrAlt} fill sizes="220px" unoptimized style={{objectFit: 'contain', padding: 10}} />
      </div>
      <div style={{flex: '1 1 200px', display: 'flex', flexDirection: 'column', gap: 6}}>
        <span style={{fontSize: 15, color: ton.muted}}>{T.qrStitek}</span>
        <span style={{fontSize: 15, color: ton.muted, marginTop: 16}}>{T.ucetStitek}</span>
        <span style={{fontSize: 'clamp(22px,2vw,28px)', fontWeight: 800, letterSpacing: '-0.01em', whiteSpace: 'nowrap', color: ton.heading}}>2002976495 / 2010</span>
      </div>
    </div>
  )
}

// ─── Kontaktní formulář ──────────────────────────────────────────────────────

export function MediaFormular({T}) {
  const {ton} = useDesign()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState('')
  const [status, setStatus] = useState('idle')

  const odeslat = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('https://formsubmit.co/ajax/info@czechhorizons.eu', {
        method: 'POST',
        headers: {'Content-Type': 'application/json', 'Accept': 'application/json'},
        body: JSON.stringify({_subject: T.predmet(name), jmeno: name, email, zprava: msg}),
      })
      const data = await res.json()
      setStatus(data.success === 'true' || data.success === true ? 'done' : 'error')
    } catch {
      setStatus('error')
    }
  }

  const obal = {borderRadius: 22, background: ton.card, padding: 'clamp(24px,3vw,36px)', boxSizing: 'border-box', height: '100%'}
  if (status === 'done') return (
    <div style={{...obal, display: 'flex', flexDirection: 'column', gap: 10, justifyContent: 'center'}}>
      <h3 style={{margin: 0, fontSize: 28, fontWeight: 800, letterSpacing: '-0.02em', color: ton.heading}}>{T.diky}</h3>
      <p style={{margin: 0, fontSize: 16, color: ton.body}}>{T.dikyText}</p>
    </div>
  )
  const pole = {
    padding: '14px 16px', borderRadius: 14, border: `1px solid ${ton.inputBorder}`, background: ton.inputBg,
    color: ton.text, fontSize: 16, fontFamily: 'inherit', outline: 'none', transition: 'border-color .2s',
  }
  const stitek = {fontSize: 14, fontWeight: 600, color: ton.body}
  return (
    <form onSubmit={odeslat} style={{...obal, display: 'flex', flexDirection: 'column', gap: 18}}>
      <style>{`.ds-pole:focus { border-color: ${C.orange} !important; } .ds-pole::placeholder { color: ${ton.muted}; }`}</style>
      <label style={{display: 'flex', flexDirection: 'column', gap: 8}}>
        <span style={stitek}>{T.jmeno}</span>
        <input className="ds-pole" type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder={T.jmenoPh} style={pole} />
      </label>
      <label style={{display: 'flex', flexDirection: 'column', gap: 8}}>
        <span style={stitek}>{T.email}</span>
        <input className="ds-pole" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder={T.emailPh} style={pole} />
      </label>
      <label style={{display: 'flex', flexDirection: 'column', gap: 8}}>
        <span style={stitek}>{T.zprava}</span>
        <textarea className="ds-pole" required value={msg} onChange={(e) => setMsg(e.target.value)} rows={4} placeholder={T.zpravaPh} style={{...pole, resize: 'vertical'}} />
      </label>
      <div><Tlacitko type="submit" disabled={status === 'sending'}>{status === 'sending' ? T.odesilam : T.odeslat}</Tlacitko></div>
      {status === 'error' && (
        <p style={{margin: 0, fontSize: 14, lineHeight: 1.6, color: ton.body}}>
          {T.chyba}{' '}<a href="mailto:info@czechhorizons.eu" style={{color: ton.heading, fontWeight: 700}}>info@czechhorizons.eu</a>
        </p>
      )}
    </form>
  )
}

// ─── Řez truhlíkem ───────────────────────────────────────────────────────────

// Vrstvy shora dolů; mx/my = pozice čísla v řezu
const VRSTVY = [
  {c: C.green, mx: 140, my: 125},
  {c: C.teal, mx: 160, my: 215},
  {c: C.yellow, mx: 300, my: 210},
  {c: C.green, mx: 300, my: 356},
  {c: C.teal, mx: 525, my: 300},
  {c: C.orange, mx: 55, my: 260},
]

const BYLINKY_STONKY = [
  'M130 118 C128 90 120 70 112 52', 'M130 118 C134 92 146 76 160 64', 'M130 110 C124 96 110 90 98 88',
  'M210 118 C212 96 206 80 214 60', 'M210 106 C222 96 232 94 240 96',
  'M400 118 C398 90 404 72 396 46', 'M400 110 C388 98 378 96 368 98', 'M400 100 C412 88 424 84 436 86',
  'M470 118 C474 96 486 82 492 70', 'M470 112 C462 98 456 88 452 74',
]
const BYLINKY_LISTY = [[112, 52], [160, 64], [98, 88], [214, 60], [240, 96], [396, 46], [368, 98], [436, 86], [492, 70], [452, 74]]
const OKRAJ_Y = [160, 230, 300, 370]
const NOPY_Y = [140, 180, 220, 260, 300, 340, 380]

export function MediaRez({sel, onSel, label}) {
  const vrstva = (n) => ({
    className: 'zk-vrstva', onClick: () => onSel(n), style: {opacity: sel < 0 || sel === n ? 1 : 0.4},
  })
  return (
    <svg viewBox="0 0 600 470" width="100%" role="img" aria-label={label} style={{display: 'block', maxWidth: 680}}>
      <g fill="none" stroke={C.green} strokeWidth="5" strokeLinecap="round">
        {BYLINKY_STONKY.map((d) => <path key={d} d={d} />)}
      </g>
      <g fill={C.green}>
        {BYLINKY_LISTY.map(([x, y]) => <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="10" ry="6" />)}
      </g>

      {/* 6 Smrkové truhlíky */}
      <g {...vrstva(5)}>
        <path d="M40 96 H70 V414 H530 V96 H560 V444 H40 Z" fill="#b5652f" />
        <g stroke="#8a4a20" strokeWidth="2">
          {OKRAJ_Y.map((y) => <line key={`l${y}`} x1="40" y1={y} x2="70" y2={y} />)}
          {OKRAJ_Y.map((y) => <line key={`r${y}`} x1="530" y1={y} x2="560" y2={y} />)}
          <line x1="70" y1="429" x2="530" y2="429" />
        </g>
        <rect x="38" y="90" width="34" height="10" rx="3" fill="#3b2a20" />
        <rect x="528" y="90" width="34" height="10" rx="3" fill="#3b2a20" />
      </g>
      {/* 5 Nopová fólie */}
      <g {...vrstva(4)}>
        <path d="M70 100 H80 V404 H520 V100 H530 V414 H70 Z" fill="#2b3433" />
        <g fill="#55615e">
          {NOPY_Y.map((y) => <circle key={`l${y}`} cx="75" cy={y} r="2" />)}
          {NOPY_Y.map((y) => <circle key={`r${y}`} cx="525" cy={y} r="2" />)}
        </g>
      </g>
      {/* 4 Spodní vrstva */}
      <g {...vrstva(3)}>
        <rect x="80" y="302" width="440" height="102" fill="#a88456" />
        <g fill="#7d5f38">
          <ellipse cx="120" cy="330" rx="16" ry="5" transform="rotate(-18 120 330)" />
          <ellipse cx="190" cy="372" rx="18" ry="5" transform="rotate(12 190 372)" />
          <ellipse cx="260" cy="340" rx="14" ry="4" transform="rotate(-8 260 340)" />
          <ellipse cx="350" cy="384" rx="16" ry="5" transform="rotate(20 350 384)" />
          <ellipse cx="420" cy="334" rx="18" ry="5" transform="rotate(-14 420 334)" />
          <ellipse cx="480" cy="376" rx="14" ry="4" transform="rotate(8 480 376)" />
        </g>
        <g fill="#c9a777">
          <rect x="150" y="318" width="14" height="5" rx="2" transform="rotate(30 150 318)" />
          <rect x="300" y="360" width="16" height="5" rx="2" transform="rotate(-25 300 360)" />
          <rect x="460" y="320" width="14" height="5" rx="2" transform="rotate(40 460 320)" />
          <rect x="230" y="390" width="14" height="5" rx="2" transform="rotate(-10 230 390)" />
        </g>
      </g>
      {/* 2 Zemina */}
      <g {...vrstva(1)}>
        <rect x="80" y="132" width="440" height="170" fill="#4a3426" />
        <g fill="#6b4c37">
          {[[110, 170, 3], [160, 230, 2.5], [200, 160, 2], [130, 280, 3], [410, 180, 3], [460, 250, 2.5], [380, 270, 2], [490, 160, 2], [220, 270, 2.5]].map(([x, y, r]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
          ))}
        </g>
      </g>
      {/* 3 Olla */}
      <g {...vrstva(2)}>
        <path d="M286 112 H314 V146 C350 156 366 186 366 220 C366 262 338 292 300 292 C262 292 234 262 234 220 C234 186 250 156 286 146 Z" fill="#c9793a" />
        <rect x="280" y="106" width="40" height="10" rx="4" fill="#a85f26" />
        <path d="M262 214 C262 244 278 266 300 270" fill="none" stroke="#e8a46a" strokeWidth="4" strokeLinecap="round" />
        <g fill="#7fb8c9">
          <circle cx="222" cy="210" r="3" /><circle cx="212" cy="236" r="2.5" />
          <circle cx="378" cy="214" r="3" /><circle cx="388" cy="240" r="2.5" />
        </g>
      </g>
      {/* 1 Vlněná deka */}
      <g {...vrstva(0)}>
        <path d="M80 118 H280 V132 H80 Z M320 118 H520 V132 H320 Z" fill="#e6dcc4" />
        <path d="M84 125 q8 -5 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 M324 125 q8 -5 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0" fill="none" stroke="#c7b998" strokeWidth="2" />
      </g>

      {VRSTVY.map((v, n) => (
        <g key={n} className="zk-vrstva" onClick={() => onSel(n)} aria-hidden="true">
          <circle cx={v.mx} cy={v.my} r="15" fill={sel === n ? C.yellow : C.cream} stroke={C.dark} strokeWidth="2" />
          <text x={v.mx} y={v.my + 5} textAnchor="middle" fontFamily="inherit" fontSize="14" fontWeight="800" fill={C.dark}>{n + 1}</text>
        </g>
      ))}
    </svg>
  )
}


export function MediaRezKarta(props) {
  const {ton} = useDesign()
  return (
    <div style={{borderRadius: 22, background: ton.dark ? C.creamDark : ton.card, padding: 'clamp(20px,3vw,36px) clamp(16px,2.5vw,28px) clamp(12px,2vw,20px)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', height: '100%', boxSizing: 'border-box'}}>
      <MediaRez {...props} />
    </div>
  )
}
