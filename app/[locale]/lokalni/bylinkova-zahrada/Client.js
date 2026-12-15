'use client'
import {useState, useEffect} from 'react'
import {useLocale} from 'next-intl'
import Image from 'next/image'
import {C} from '@/app/components/Colors'
import {TRUHLIKY as TRUHLIKY_CS} from './data'
import {TRUHLIKY as TRUHLIKY_EN} from './data-en'
import {Kucharka} from './Kucharka'
import {kucharkaBylinky} from './kucharka-data'
import {UvodZahrady, CISLA_TRUHLIKU} from './UvodZahrady'

// ─── SVG property pictograms (28px) ───────────────────────────────────────────

function IconSun({text}) {
  const t = (text || '').toLowerCase()
  const isShade = /^stín|^shade/.test(t)
  const isPartial = /polostín|partial shade/.test(t)

  if (isShade) return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <ellipse cx="14" cy="18.5" rx="10" ry="5.5" fill="#94afc0" opacity="0.8"/>
      <ellipse cx="10" cy="16" rx="5.5" ry="5" fill="#a8c2d0" opacity="0.88"/>
      <ellipse cx="17.5" cy="15" rx="5" ry="4.5" fill="#a8c2d0" opacity="0.88"/>
      <ellipse cx="14" cy="13" rx="5.5" ry="5" fill="#c4d8e4" opacity="0.85"/>
    </svg>
  )

  if (isPartial) return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <circle cx="14" cy="14" r="5.5" fill="#f2b63a" opacity="0.16"/>
      <path d="M14,8.5 A5.5,5.5 0 0,0 14,19.5 Z" fill="#f2b63a" opacity="0.92"/>
      {[0,45,90,135,180,225,270,315].map((a, i) => {
        const cos = Math.cos(a*Math.PI/180), sin = Math.sin(a*Math.PI/180)
        return <line key={i} x1={14+cos*7.5} y1={14+sin*7.5} x2={14+cos*9.8} y2={14+sin*9.8}
          stroke="#f2b63a" strokeWidth="2" strokeLinecap="round"
          opacity={cos < -0.1 ? 0.9 : 0.12}/>
      })}
    </svg>
  )

  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <circle cx="14" cy="14" r="5.5" fill="#f2b63a"/>
      {[0,45,90,135,180,225,270,315].map((a, i) => {
        const cos = Math.cos(a*Math.PI/180), sin = Math.sin(a*Math.PI/180)
        return <line key={i} x1={14+cos*7.5} y1={14+sin*7.5} x2={14+cos*9.8} y2={14+sin*9.8}
          stroke="#f2b63a" strokeWidth="2" strokeLinecap="round"/>
      })}
    </svg>
  )
}

function IconWater({text}) {
  const t = (text || '').toLowerCase()
  const low = /nízká|low watering/.test(t), high = /vyšší|high watering/.test(t)
  const n = low ? 1 : high ? 3 : 2
  return (
    <svg width="28" height="28" viewBox="0 0 20 20" fill="none">
      {[0,1,2].map(i => (
        <path key={i} d={`M${2.5+i*6+3},16 Q${2.5+i*6},11 ${2.5+i*6+3},8 Q${2.5+i*6+6},11 ${2.5+i*6+3},16 Z`}
          fill="#2d8a7a" opacity={i < n ? 0.85 : 0.18}/>
      ))}
    </svg>
  )
}

function IconFrost({text}) {
  const hardy = /^ano|^yes/.test(text)
  return (
    <svg width="28" height="28" viewBox="0 0 20 20" fill="none">
      {hardy ? (
        [0,60,120].map((a, i) => {
          const cos = Math.cos(a*Math.PI/180), sin = Math.sin(a*Math.PI/180)
          return <g key={i}>
            <line x1={10-cos*7.5} y1={10-sin*7.5} x2={10+cos*7.5} y2={10+sin*7.5} stroke="#7dd3e8" strokeWidth="1.6" strokeLinecap="round"/>
            {[0.45,-0.45].map((f,j) => {
              const a2 = (a+90)*Math.PI/180
              return <line key={j} x1={10+cos*7.5*f} y1={10+sin*7.5*f}
                x2={10+cos*7.5*f+Math.cos(a2)*3.5} y2={10+sin*7.5*f+Math.sin(a2)*3.5}
                stroke="#7dd3e8" strokeWidth="1.2" strokeLinecap="round"/>
            })}
          </g>
        })
      ) : (
        <>
          <circle cx="10" cy="10" r="6" stroke="#e8823d" strokeWidth="1.5" opacity="0.35"/>
          <line x1="6" y1="6" x2="14" y2="14" stroke="#e8823d" strokeWidth="2" strokeLinecap="round"/>
        </>
      )}
    </svg>
  )
}

function IconBee({active}) {
  return (
    <svg width="28" height="28" viewBox="0 0 20 20" fill="none">
      <ellipse cx="10" cy="12.5" rx="4.5" ry="5.5" fill={active ? '#f2b63a' : '#f2b63a28'}/>
      {active && <>
        <line x1="6.5" y1="10" x2="13.5" y2="10" stroke="#1a3d3a" strokeWidth="1" opacity="0.7"/>
        <line x1="5.8" y1="12.5" x2="14.2" y2="12.5" stroke="#1a3d3a" strokeWidth="1" opacity="0.7"/>
        <line x1="6.5" y1="15" x2="13.5" y2="15" stroke="#1a3d3a" strokeWidth="1" opacity="0.7"/>
        <path d="M5.5,9.5 Q2,6 5,5 Q6.5,7 10,8" fill="white" opacity="0.7"/>
        <path d="M14.5,9.5 Q18,6 15,5 Q13.5,7 10,8" fill="white" opacity="0.7"/>
      </>}
    </svg>
  )
}

function IconLifespan({text}) {
  const annual = /jednoletka|\bannual\b/.test(text), biennial = /dvouletka|biennial/.test(text)
  return (
    <svg width="28" height="28" viewBox="0 0 20 20" fill="none">
      {annual && <text x="5" y="15" fontSize="13" fontWeight="800" fill="#e8823d">1</text>}
      {biennial && <text x="4" y="15" fontSize="13" fontWeight="800" fill="#f2b63a">2</text>}
      {!annual && !biennial && <>
        <path d="M5,10 Q5,4 10,4 Q15,4 15,10 Q15,16 10,16 Q7,16 5.5,13.5" stroke="#4a9b4e" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
        <path d="M4.5,13.5 L5.5,13.5 L5.5,15" stroke="#4a9b4e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </>}
    </svg>
  )
}

function PropPics({herb}) {
  return (
    <div style={{display:'flex',gap:6,alignItems:'center'}}>
      <IconSun text={herb.svetlo}/>
      <IconWater text={herb.voda}/>
      <IconFrost text={herb.mrazuvzdornost}/>
      <IconBee active={herb.opylovaci}/>
      <IconLifespan text={herb.zivotnost}/>
    </div>
  )
}

// ─── Herb modal ────────────────────────────────────────────────────────────────

function PropRow({label, value, T}) {
  if (value === null || value === undefined) return null
  return (
    <div style={{display:'flex',gap:12,padding:'8px 0',borderBottom:`1px solid ${C.creamDark}`}}>
      <span style={{fontSize:11,fontWeight:700,textTransform:'uppercase',letterSpacing:'0.12em',color:C.teal,flexShrink:0,width:96,paddingTop:1}}>{label}</span>
      <span style={{fontSize:14,color:C.ink,lineHeight:1.5}}>{value === true ? T.yes : value === false ? T.no : value}</span>
    </div>
  )
}

function HerbModal({herb, planterColor, onClose, onRecipes, isEN, T}) {
  const paras = herb.popis ? herb.popis.split('\n\n') : []
  const pocetReceptu = kucharkaBylinky(herb.latinsky, isEN).recepty.length
  return (
    <div role="dialog" aria-modal="true" aria-label={herb.nazev}
      onClick={e => e.target === e.currentTarget && onClose()}
      style={{position:'fixed',inset:0,zIndex:1000,background:'rgba(10,26,24,0.88)',backdropFilter:'blur(6px)',
        display:'flex',alignItems:'flex-end',justifyContent:'center',
        padding:'clamp(16px,3vw,48px)'}}>
      <div className="herb-modal-panel" style={{background:C.cream,borderRadius:20,maxWidth:740,width:'100%',
        boxShadow:'0 32px 80px rgba(0,0,0,0.45)',display:'flex',flexDirection:'column',overflow:'hidden',
        animation:'herbFlyIn 0.4s cubic-bezier(0.16,1,0.3,1) both'}}>
        {/* Header — outside scroll container, always visible */}
        <div style={{flexShrink:0,padding:'clamp(22px,3vw,34px) clamp(22px,3vw,34px) 0',display:'flex',justifyContent:'space-between',alignItems:'flex-start',gap:16,background:C.cream,zIndex:1}}>
          <div style={{flex:1}}>
            <div style={{fontSize:11,fontWeight:700,textTransform:'uppercase',letterSpacing:'0.2em',color:C.teal,marginBottom:8}}>
              <span style={{color:C.orange}}>❋</span> {T.herb}
            </div>
            <h2 style={{fontSize:'clamp(24px,2.8vw,42px)',fontWeight:800,color:C.dark,margin:'0 0 4px',letterSpacing:'-0.03em',lineHeight:1.05}}>
              {herb.nazev}
            </h2>
            <div style={{fontSize:'clamp(12px,0.95vw,15px)',fontStyle:'italic',color:C.ink,opacity:0.5}}>
              {herb.latinsky}
              {herb.synonymum && <span style={{opacity:0.7}}> · syn. {herb.synonymum}</span>}
            </div>
            {pocetReceptu > 0 && (
              <button type="button" onClick={onRecipes} style={{marginTop:14,border:0,cursor:'pointer',fontFamily:'inherit',
                background:C.dark,color:C.cream,borderRadius:999,padding:'9px 18px',fontSize:14,fontWeight:700,touchAction:'manipulation'}}>
                {T.recipesLink(pocetReceptu)}
              </button>
            )}
          </div>
          <button onClick={onClose} aria-label={T.closeLabel} style={{flexShrink:0,width:44,height:44,borderRadius:100,
            border:`1px solid ${C.creamDark}`,background:C.creamDark,cursor:'pointer',fontSize:22,color:C.dark,
            display:'flex',alignItems:'center',justifyContent:'center',lineHeight:1,transition:'background 0.2s',
            touchAction:'manipulation'}}>×</button>
        </div>
        {/* Scrollable content */}
        <div style={{flex:1,overflowY:'auto',paddingBottom:'clamp(16px,2vw,24px)'}}>
          <div style={{padding:'clamp(14px,1.8vw,20px) clamp(22px,3vw,34px)',display:'flex',alignItems:'center',gap:8,
            borderBottom:`2px solid ${planterColor}22`}}>
            <PropPics herb={herb}/>
            <div style={{height:2,flex:1,minWidth:40,background:`linear-gradient(to right, ${planterColor}, transparent)`,borderRadius:1,marginLeft:6}}/>
          </div>
          <div style={{padding:'0 clamp(22px,3vw,34px)'}}>
            <PropRow label={T.light}      value={herb.svetlo}           T={T}/>
            <PropRow label={T.water}      value={herb.voda}             T={T}/>
            <PropRow label={T.harvest}    value={herb.sklizen}          T={T}/>
            <PropRow label={T.lifespan}   value={herb.zivotnost}        T={T}/>
            <PropRow label={T.frost}      value={herb.mrazuvzdornost}   T={T}/>
            <PropRow label={T.pollinators} value={herb.opylovaci}       T={T}/>
            <PropRow label={T.collect}    value={herb.coSeSbira}        T={T}/>
          </div>
          {paras[0] && (
            <div style={{padding:'clamp(16px,2vw,22px) clamp(22px,3vw,34px) 0'}}>
              <div style={{fontSize:10,fontWeight:700,textTransform:'uppercase',letterSpacing:'0.15em',color:C.teal,marginBottom:8}}>{T.usedFor}</div>
              <p style={{fontSize:'clamp(13px,1vw,15px)',lineHeight:1.75,color:C.ink,margin:0,opacity:0.82}}>{paras[0]}</p>
            </div>
          )}
          {paras[1] && (
            <div style={{padding:'clamp(16px,2vw,22px) clamp(22px,3vw,34px) 0',marginTop:4}}>
              <div style={{fontSize:10,fontWeight:700,textTransform:'uppercase',letterSpacing:'0.15em',color:C.teal,marginBottom:8}}>{T.howToGrow}</div>
              <p style={{fontSize:'clamp(13px,1vw,15px)',lineHeight:1.75,color:C.ink,margin:0,opacity:0.82}}>{paras[1]}</p>
            </div>
          )}
          {herb.upozorneni && (
            <div style={{margin:'clamp(18px,2.5vw,26px) clamp(22px,3vw,34px) 0',padding:'14px 18px',
              background:C.orange+'10',borderLeft:`3px solid ${C.orange}`,borderRadius:'0 10px 10px 0'}}>
              <div style={{fontSize:10,fontWeight:700,textTransform:'uppercase',letterSpacing:'0.15em',color:C.orange,marginBottom:6}}>{T.noteLabel}</div>
              <p style={{fontSize:'clamp(12px,0.9vw,14px)',lineHeight:1.65,color:C.ink,margin:0,opacity:0.82}}>{herb.upozorneni}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ─── Contact form ──────────────────────────────────────────────────────────────

function ContactForm({T}) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState('')
  const [status, setStatus] = useState('idle')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('https://formsubmit.co/ajax/info@czechhorizons.eu', {
        method: 'POST',
        headers: {'Content-Type':'application/json','Accept':'application/json'},
        body: JSON.stringify({
          _subject: T.emailSubject(name),
          jmeno: name,
          email,
          zprava: msg,
        }),
      })
      const data = await res.json()
      setStatus(data.success === 'true' || data.success === true ? 'done' : 'error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'done') return (
    <div style={{padding:'clamp(32px,4vw,56px)',textAlign:'center',border:`1.5px solid ${C.green}40`,borderRadius:20,background:`${C.green}08`}}>
      <div style={{fontSize:'clamp(36px,4vw,64px)',marginBottom:16}}>🌿</div>
      <h3 style={{fontSize:'clamp(22px,2.2vw,36px)',fontWeight:800,color:C.cream,margin:'0 0 12px',letterSpacing:'-0.02em'}}>{T.successTitle}</h3>
      <p style={{fontSize:'clamp(15px,1.1vw,18px)',color:`${C.cream}99`,margin:0}}>{T.successDesc}</p>
    </div>
  )

  return (
    <form onSubmit={handleSubmit} style={{display:'flex',flexDirection:'column',gap:16}}>
      <div style={{display:'flex',flexDirection:'column',gap:6}}>
        <label style={{fontSize:12,fontWeight:700,textTransform:'uppercase',letterSpacing:'0.12em',color:`${C.cream}66`}}>
          {T.nameLabel}
        </label>
        <input type="text" required value={name} onChange={e => setName(e.target.value)}
          placeholder={T.namePlaceholder}
          style={{padding:'12px 16px',borderRadius:10,border:`1.5px solid rgba(255,255,255,0.12)`,
            background:'rgba(255,255,255,0.06)',color:C.cream,fontSize:15,outline:'none',
            transition:'border-color 0.2s'}}/>
      </div>
      <div style={{display:'flex',flexDirection:'column',gap:6}}>
        <label style={{fontSize:12,fontWeight:700,textTransform:'uppercase',letterSpacing:'0.12em',color:`${C.cream}66`}}>
          {T.emailLabel}
        </label>
        <input type="email" required value={email} onChange={e => setEmail(e.target.value)}
          placeholder={T.emailPlaceholder}
          style={{padding:'12px 16px',borderRadius:10,border:`1.5px solid rgba(255,255,255,0.12)`,
            background:'rgba(255,255,255,0.06)',color:C.cream,fontSize:15,outline:'none',
            transition:'border-color 0.2s'}}/>
      </div>
      <div style={{display:'flex',flexDirection:'column',gap:6}}>
        <label style={{fontSize:12,fontWeight:700,textTransform:'uppercase',letterSpacing:'0.12em',color:`${C.cream}66`}}>
          {T.msgLabel}
        </label>
        <textarea required value={msg} onChange={e => setMsg(e.target.value)} rows={4}
          placeholder={T.msgPlaceholder}
          style={{padding:'12px 16px',borderRadius:10,border:`1.5px solid rgba(255,255,255,0.12)`,
            background:'rgba(255,255,255,0.06)',color:C.cream,fontSize:15,outline:'none',resize:'vertical',
            transition:'border-color 0.2s',fontFamily:'inherit'}}/>
      </div>
      <button type="submit" disabled={status==='sending'} style={{
        alignSelf:'flex-start',padding:'14px 32px',borderRadius:100,border:'none',
        background: status==='sending' ? `${C.green}66` : C.green,
        color:C.dark,fontSize:14,fontWeight:800,cursor: status==='sending' ? 'default' : 'pointer',
        letterSpacing:'0.06em',textTransform:'uppercase',transition:'background 0.2s',
      }}>
        {status==='sending' ? T.sending : T.send}
      </button>
      {status==='error' && (
        <div style={{fontSize:13,color:`${C.cream}bb`,margin:0,lineHeight:1.6}}>
          {T.errorMsg}{' '}
          <a href="mailto:info@czechhorizons.eu" style={{color:C.green,textDecoration:'underline'}}>
            info@czechhorizons.eu
          </a>
        </div>
      )}
    </form>
  )
}

// ─── Main page export ──────────────────────────────────────────────────────────

export function BylinkoveZahradyClient({akce = []}) {
  const locale = useLocale()
  const isEN = locale === 'en'
  const TRUHLIKY = isEN ? TRUHLIKY_EN : TRUHLIKY_CS

  const T = isEN ? {
    yes: 'yes', no: 'no',
    herbs: (n) => `${n} herb${n === 1 ? '' : 's'}`,
    backToPlanters: '← Back to planters',
    herb: 'Herb', closeLabel: 'Close',
    recipesLink: (n) => `${n} recipes in the cookbook →`,
    usedFor: 'What it\'s used for', howToGrow: 'How to grow it',
    noteLabel: 'Note / Did you know',
    light: 'Light', water: 'Water', harvest: 'Harvest', lifespan: 'Lifespan',
    frost: 'Frost', pollinators: 'Pollinators', collect: 'What to pick',
    nameLabel: 'Your name *', namePlaceholder: 'Jane Smith',
    emailLabel: 'Your e-mail *', emailPlaceholder: 'your@email.com',
    msgLabel: 'Message *', msgPlaceholder: 'Write to us…',
    sending: 'Sending…', send: 'Send message',
    errorMsg: 'Failed to send. Write to us directly at',
    emailSubject: (n) => `Herb Garden – message from ${n}`,
    successTitle: 'Thanks, we\'ll be in touch!', successDesc: 'We received your message.',
    heroLabel: 'Local project — Prague 6, Hanspaulka',
    heroH1a: 'Community', heroH1b: 'herb garden.',
    heroDesc: 'Six planters and more than 50 kinds of herbs, open to everyone who passes by. Pick a planter and see what grows in it.',
    heroRecipesCta: 'Recipes from the herbs ↓', heroFindUs: 'Find us',
    withRecipes: (n) => `${n} with recipes`,
    recipesCount: (n) => `${n} recipe${n === 1 ? '' : 's'}`,
    howToLabel: '001 — How to use the garden',
    howToH2a: 'Come, smell', howToH2b: 'the herbs.',
    howToDesc: 'The garden is open every day. The herbs are here for everyone — the curious, the cook, or those who just want a moment to pause.',
    howToCards: [
      {icon:'🌿', title:'Smell & taste',    text:'Lean in and take a sniff, then taste a leaf straight from the planter.'},
      {icon:'✂️', title:'Pick some',        text:'Take a few leaves home for your kitchen.'},
      {icon:'🌱', title:'Pick gently',      text:'Take just a few leaves, not whole plants. Always leave the roots in the soil.'},
      {icon:'🙏', title:'Be considerate',   text:'Leave some for others — take only as much as you will actually use.'},
      {icon:'💧', title:'Water helps',      text:'If you see a dry planter, a glass of water will do it good.'},
    ],
    mapLabel: '003 — Find us',
    mapH2a: 'The park behind', mapH2b: 'Tesco.',
    mapAddrLabel: 'Address',
    mapAddr1: 'The park behind Tesco, Hanspaulka', mapAddr2: 'Prague 6 — Dejvice',
    mapGpsLabel: 'GPS coordinates',
    whyLabel: '004 — Why we created the garden',
    whyH2a: 'A small space', whyH2b: 'with great meaning.',
    whyP1: 'We created the herb garden to give Hanspaulka a little place where people can stop, smell the herbs, learn something new, and maybe take a few leaves home.',
    whyP2: 'It\'s not only about growing plants. We want to support neighbourhood life, show that even a small public space can have meaning, and bring people closer to herbs they know from the kitchen but rarely see growing in front of them.',
    whyCards: [
      {barva:C.green,  nadpis:'Community pilot',    text:'The garden is a pilot step. We want to find out whether it makes sense to develop similar community and green activities in Hanspaulka.'},
      {barva:C.teal,   nadpis:'Neighbourhood ties', text:'The project aims to strengthen local connections, bring different generations together, and test interest in a larger community garden.'},
      {barva:C.orange, nadpis:'Herb education',     text:'We want to show how various herbs look, how they grow, and how they can be incorporated into everyday cooking.'},
    ],
    supportLabel: '005 — Support the garden',
    supportH2a: 'Help us keep', supportH2b: 'the garden growing.',
    supportP1: 'If the herb garden makes you happy, you can support it with any voluntary amount by QR payment or bank transfer.',
    supportP2: 'The contribution is fully voluntary. It is not required for using the garden, but we will be very grateful for it. It helps us keep the garden cared for, replenished and ready for everyone who stops by.',
    supportUseTitle: 'What the support is used for',
    supportUseText: 'The money goes primarily and directly into the material upkeep of the garden: soil, seedlings, small tools, watering supplies, planter repairs and seasonal replenishment.',
    supportQrAlt: 'QR payment for supporting the herb garden',
    supportQrLabel: 'QR payment',
    supportAccountLabel: 'Bank account',
    supportAccountNumber: '2002976495 / 2010',
    involvedLabel: '006 — Get involved',
    involvedH2a: 'Want to', involvedH2b: 'help?',
    involvedPoints: [
      'Write to us if you\'d like to help with the garden',
      'Send us a recipe using a herb from our garden',
      'Let us know what you\'d like to see in the garden next',
    ],
    eventsLabel: '007 — Project events',
    eventsPast: 'Past', eventsUpcoming: 'Upcoming',
    eventsCount: (n) => `${n} event${n === 1 ? '' : 's'}`,
    behindLabel: '008 — Behind the scenes',
    behindH2a: 'How we', behindH2b: 'built it.',
    constructionLabel: 'Construction and materials',
    constructionCards: [
      {icon:'🪵', nazev:'Spruce planters',        popis:'We built the planters ourselves from spruce wood. The surface was then charred and painted — giving it a natural aesthetic finish and making it more resistant to moisture.', barva:C.orange},
      {icon:'🌍', nazev:'Soil from Jena',          popis:'As the base we used a standard mix from the Jena compost facility. This organic, nutrient-rich soil gives the herbs good growing conditions without artificial fertilisers.', barva:C.teal},
      {icon:'🧶', nazev:'Wool mulch blanket',      popis:'Instead of a plastic mulch film we chose a wool blanket — plastic from film gradually leaches into the soil over time. Wool retains moisture, suppresses weeds, and is biodegradable.', barva:C.green},
      {icon:'💧', nazev:'Olla irrigation pots',   popis:'The beds contain 8 ceramic Olla pots (5 l each), buried directly in the soil. Water seeps slowly through the porous walls directly to the roots — efficiently and exactly where needed.', barva:C.yellow},
      {icon:'🍂', nazev:'Base layer from neighbours', popis:'The bottom third of each planter is filled with leaves, grass and wood chips from Hanspaulka neighbours. The organic material slowly composts, releases nutrients, and helps retain moisture.', barva:C.green},
      {icon:'🛡️', nazev:'Drainage membrane',      popis:'The inside walls of the planters are lined around the whole perimeter with a drainage membrane. It separates the soil from the wood, protects the planter from moisture, and extends its lifespan.', barva:C.teal},
    ],
    sourcesLabel: 'Where we source the herbs',
    sourceCards: [
      {emoji:'🌱', nazev:'Spomyšl Nursery',         popis:'A family nursery with a wide selection of herb seedlings grown with care and expertise.'},
      {emoji:'🌿', nazev:'Chládek Nursery',          popis:'A trusted supplier of quality herbs, with whom we work repeatedly and gladly.'},
      {emoji:'🔬', nazev:'ČZU Research Greenhouses', popis:'The Czech University of Life Sciences provides us with rarer and less common herb varieties from their research collections.'},
    ],
    euTextPre: 'This project is being implemented by', euOrgName: 'Czech Horizons z. s.',
    euTextMid: 'with support from the', euProgName: 'European Solidarity Corps',
    euDisclaimer: 'This project is supported by the European Solidarity Corps programme of the European Union. The views expressed are solely those of the authors and the European Union bears no responsibility for them.',
    months: ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'],
  } : {
    yes: 'ano', no: 'ne',
    herbs: (n) => `${n} bylin`,
    backToPlanters: '← Zpět na truhlíky',
    herb: 'bylinka', closeLabel: 'Zavřít',
    recipesLink: (n) => `${n} ${n < 5 ? 'recepty' : 'receptů'} v kuchařce →`,
    usedFor: 'K čemu se používá', howToGrow: 'Jak ji pěstovat',
    noteLabel: 'Upozornění / zajímavost',
    light: 'Světlo', water: 'Voda', harvest: 'Sklizeň', lifespan: 'Životnost',
    frost: 'Mráz', pollinators: 'Opylovači', collect: 'Sbírá se',
    nameLabel: 'Vaše jméno *', namePlaceholder: 'Jan Novák',
    emailLabel: 'Váš e-mail *', emailPlaceholder: 'vas@email.cz',
    msgLabel: 'Zpráva *', msgPlaceholder: 'Napište nám…',
    sending: 'Odesílám…', send: 'Odeslat zprávu',
    errorMsg: 'Odeslání se nezdařilo. Napište nám přímo na',
    emailSubject: (n) => `Bylinkové zahrady – zpráva od ${n}`,
    successTitle: 'Díky, ozveme se!', successDesc: 'Vaši zprávu jsme obdrželi.',
    heroLabel: 'Lokální projekt — Praha 6, Hanspaulka',
    heroH1a: 'Sousedská', heroH1b: 'bylinková zahrádka.',
    heroDesc: 'Šest truhlíků a přes 50 druhů bylin, volně přístupných každému, kdo jde kolem. Vyberte truhlík a podívejte se, co v něm roste.',
    heroRecipesCta: 'Recepty z bylinek ↓', heroFindUs: 'Kde nás najdete',
    withRecipes: (n) => `${n} s recepty`,
    recipesCount: (n) => `${n} ${n === 1 ? 'recept' : n < 5 ? 'recepty' : 'receptů'}`,
    howToLabel: '001 — Jak zahradu používat',
    howToH2a: 'Přijďte,', howToH2b: 'přivoňte.',
    howToDesc: 'Zahrádka je volně přístupná každý den. Bylinky jsou tady pro všechny — pro zvědavce, kuchaře i ty, kteří si chtějí jen odpočinout.',
    howToCards: [
      {icon:'🌿', title:'Přivoňte a ochutnejte', text:'Přivoňte si k bylinkám a klidně jednu ochutnejte přímo ze zahrádky.'},
      {icon:'✂️', title:'Utrhněte si',            text:'Utrhněte si pár lístků a vezměte je domů do kuchyně.'},
      {icon:'🌱', title:'Trhejte šetrně',         text:'Trhejte jen pár lístků, ne celé rostliny. Nechte kořeny v zemi.'},
      {icon:'🙏', title:'Buďte ohleduplní',       text:'Nechte i pro ostatní — berte jen tolik, kolik opravdu využijete.'},
      {icon:'💧', title:'Zálivka pomůže',         text:'Pokud vidíte suchý truhlík, pomůže mu sklenka vody.'},
    ],
    mapLabel: '003 — Kde nás najdete',
    mapH2a: 'Parčík za', mapH2b: 'Tescem.',
    mapAddrLabel: 'Adresa',
    mapAddr1: 'Parčík za Tescem na Hanspaulce', mapAddr2: 'Praha 6 — Dejvice',
    mapGpsLabel: 'GPS souřadnice',
    whyLabel: '004 — Proč jsme zahrádku vytvořili',
    whyH2a: 'Malé místo', whyH2b: 's velkým smyslem.',
    whyP1: 'Bylinkové zahrady jsme vytvořili proto, aby na Hanspaulce vzniklo malé místo, kde se lidé mohou zastavit, přivonět si k bylinkám, něco se dozvědět a třeba si i pár lístků odnést domů.',
    whyP2: 'Nejde jen o pěstování. Chceme podpořit sousedský život, ukázat, že i malý veřejný prostor může mít smysl, a přiblížit lidem bylinky, které z kuchyně dobře znají, ale málokdy je vidí růst přímo před sebou.',
    whyCards: [
      {barva:C.green,  nadpis:'Komunitní pilot',    text:'Zahrádka je pilotní krok. Chceme zjistit, jestli má na Hanspaulce smysl rozvíjet podobné komunitní a zelené aktivity i dál.'},
      {barva:C.teal,   nadpis:'Sousedské vztahy',   text:'Projekt má posílit sousedské vazby, propojit různé generace a ověřit zájem o větší komunitní zahradu.'},
      {barva:C.orange, nadpis:'Edukace o bylinkách', text:'Chceme ukázat, jak různé bylinky vypadají, jak rostou a jak je lze zapojit do každodenní kuchyně.'},
    ],
    supportLabel: '005 — Podpořte zahrádku',
    supportH2a: 'Pomozte nám', supportH2b: 'zahrádku udržovat.',
    supportP1: 'Pokud vám bylinková zahrádka dělá radost, můžete ji podpořit libovolnou částkou přes QR kód nebo převodem na účet.',
    supportP2: 'Příspěvek je úplně dobrovolný. Pro používání zahrádky není potřeba, ale budeme za něj moc rádi. Pomůže nám udržovat zahrádku opečovanou, doplněnou a připravenou pro každého, kdo se u ní zastaví.',
    supportUseTitle: 'Na co příspěvek půjde',
    supportUseText: 'Podpora směřuje primárně a čistě na materiální chod zahrádky: zeminu, sazenice, drobné nářadí, věci k zalévání, opravy truhlíků a průběžné doplňování během sezóny.',
    supportQrAlt: 'QR platba na podporu bylinkové zahrádky',
    supportQrLabel: 'QR platba',
    supportAccountLabel: 'Číslo účtu',
    supportAccountNumber: '2002976495 / 2010',
    involvedLabel: '006 — Zapojte se',
    involvedH2a: 'Chcete', involvedH2b: 'pomoct?',
    involvedPoints: [
      'Napište nám, pokud chcete se zahrádkou pomoct',
      'Pošlete nám recept s bylinkou z naší zahrádky',
      'Dejte nám vědět, co byste v zahradě chtěli příště',
    ],
    eventsLabel: '007 — Akce v rámci projektu',
    eventsPast: 'Proběhlo', eventsUpcoming: 'Nadcházející',
    eventsCount: (n) => `${n} ${n === 1 ? 'akce' : n < 5 ? 'akce' : 'akcí'}`,
    behindLabel: '008 — Zákulisí zahrádky',
    behindH2a: 'Jak jsme ji', behindH2b: 'postavili.',
    constructionLabel: 'Konstrukce a materiály',
    constructionCards: [
      {icon:'🪵', nazev:'Smrkové truhlíky',        popis:'Truhlíky jsme vyrobili sami ze smrkového dřeva. Povrch byl následně opálen a natřen — dřevo tak získalo přirozené estetické zpracování a je odolnější vůči vlhkosti.', barva:C.orange},
      {icon:'🌍', nazev:'Zemina z Jeny',            popis:'Jako základ jsme použili standardní mix z kompostárny Jena. Organická zemina bohatá na živiny zajišťuje bylinkám dobré podmínky pro růst bez umělých hnojiv.', barva:C.teal},
      {icon:'🧶', nazev:'Vlněná mulčovací deka',    popis:'Místo plastové mulčovací folie jsme zvolili vlněnou deku — plast z folie totiž časem proniká do půdy. Vlna zadržuje vlhkost, potlačuje plevel a je biologicky odbouratelná.', barva:C.green},
      {icon:'💧', nazev:'Zavlažovací nádoby Olla',  popis:'V záhonech je celkem 8 keramických nádob Olla (5 l), zakopané přímo v zemině. Voda se skrze porézní stěny uvolňuje pozvolna přímo ke kořenům — úsporně a přesně tam, kde je třeba.', barva:C.yellow},
      {icon:'🍂', nazev:'Spodní vrstva od sousedů', popis:'Spodní třetina každého truhlíku je vyplněná listím, trávou a štěpkou od sousedů z Hanspaulky. Organický materiál postupně kompostuje, uvolňuje živiny a pomáhá zadržovat vodu.', barva:C.green},
      {icon:'🛡️', nazev:'Nopová fólie',             popis:'Vnitřní stěny truhlíků jsou po celém obvodu vyloženy nopovou fólií. Ta odděluje zeminu od dřeva, chrání truhlík před vlhkostí a prodlužuje jeho životnost.', barva:C.teal},
    ],
    sourcesLabel: 'Odkud bylinky máme',
    sourceCards: [
      {emoji:'🌱', nazev:'Zahradnictví Spomyšl', popis:'Rodinné zahradnictví s bohatou nabídkou bylinkových sazenic pěstovaných s péčí a zkušenostmi.'},
      {emoji:'🌿', nazev:'Zahradnictví Chládek', popis:'Osvědčený dodavatel kvalitních bylin, s nimiž spolupracujeme opakovaně a s radostí.'},
      {emoji:'🔬', nazev:'Výzkumné skleníky ČZU', popis:'Česká zemědělská univerzita nám poskytuje vzácnější a méně běžné druhy bylin ze svých výzkumných sbírek.'},
    ],
    euTextPre: 'Projekt realizuje', euOrgName: 'Czech Horizons z. s.',
    euTextMid: 'za podpory', euProgName: 'Evropského sboru solidarity',
    euDisclaimer: 'Tento projekt byl podpořen z programu Evropský sbor solidarity Evropské unie. Vyjádřené názory jsou výlučně názory autorů a Evropská unie za ně nenese žádnou odpovědnost.',
    months: ['LED','ÚNO','BŘE','DUB','KVĚ','ČVN','ČVC','SRP','ZÁŘ','ŘÍJ','LIS','PRO'],
  }

  const [selectedIdx, setSelectedIdx] = useState(CISLA_TRUHLIKU.indexOf(1))
  const [activeHerb, setActiveHerb] = useState(null)
  const [kucharkaVyber, setKucharkaVyber] = useState(null)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      if (activeHerb) setActiveHerb(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeHerb])

  useEffect(() => {
    document.body.style.overflow = activeHerb ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [activeHerb])

  const selectedTruhlík = selectedIdx !== null ? TRUHLIKY[selectedIdx] : null

  const handleRecipes = () => {
    const i = selectedTruhlík ? selectedTruhlík.bylinky.findIndex((b) => b.nazev === activeHerb.nazev) : -1
    if (i >= 0) setKucharkaVyber({p: selectedIdx, i})
    setActiveHerb(null)
    requestAnimationFrame(() => document.getElementById('kucharka')?.scrollIntoView({behavior: 'smooth'}))
  }

  const formatDate = (dateStr) => {
    if (!dateStr) return {}
    const d = new Date(dateStr)
    const m = T.months[d.getMonth()]
    return {den: d.getDate(), mesic: m, rok: d.getFullYear()}
  }

  return (
    <>
      <style>{`
        @keyframes herbFlyIn {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        input:focus, textarea:focus { border-color: rgba(255,255,255,0.35) !important; }
      `}</style>

      <main>

        {/* ── Úvod + truhlíky ───────────────────────────────────────────── */}
        <UvodZahrady truhliky={TRUHLIKY} isEN={isEN} T={T} selectedIdx={selectedIdx} onSelect={setSelectedIdx} onHerbClick={setActiveHerb} />

        {/* ── How to use ───────────────────────────────────────────────── */}
        <section style={{background:C.creamDark,padding:'clamp(60px,8vw,100px) clamp(24px,5vw,80px)'}}>
          <div style={{maxWidth:1400,margin:'0 auto'}}>
            <div style={{marginBottom:'clamp(36px,5vw,56px)'}}>
              <div style={{fontSize:'clamp(11px,0.85vw,14px)',letterSpacing:'0.2em',textTransform:'uppercase',fontWeight:700,marginBottom:16,color:C.teal}}>
                <span style={{color:C.orange}}>❋</span> {T.howToLabel}
              </div>
              <h2 style={{fontSize:'clamp(36px,5vw,72px)',fontWeight:800,lineHeight:0.95,letterSpacing:'-0.03em',margin:'0 0 clamp(16px,2vw,24px)',color:C.dark}}>
                {T.howToH2a} <span style={{color:C.orange}}>{T.howToH2b}</span>
              </h2>
              <p style={{fontSize:'clamp(16px,1.2vw,20px)',lineHeight:1.65,color:`${C.ink}bb`,margin:0,maxWidth:600}}>
                {T.howToDesc}
              </p>
            </div>

            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill, minmax(clamp(180px,22vw,260px),1fr))',gap:12}}>
              {T.howToCards.map(({icon, title, text}, i) => (
                <div key={i} style={{
                  padding:'clamp(18px,1.8vw,24px)',
                  background:C.cream,
                  borderRadius:16,
                  border:`1px solid ${C.ink}08`,
                }}>
                  <span style={{fontSize:'clamp(22px,2.5vw,28px)',display:'block',marginBottom:10}}>{icon}</span>
                  <div style={{fontSize:'clamp(13px,1.05vw,15px)',fontWeight:800,color:C.dark,marginBottom:6,lineHeight:1.25}}>{title}</div>
                  <p style={{fontSize:'clamp(12px,0.9vw,14px)',lineHeight:1.6,color:C.ink,margin:0,opacity:0.7}}>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Kuchařka ─────────────────────────────────────────────────── */}
        <Kucharka truhliky={TRUHLIKY} isEN={isEN} vyber={kucharkaVyber} />

        {/* ── Map ──────────────────────────────────────────────────────── */}
        <section id="mapa" style={{background:C.dark,padding:'clamp(60px,8vw,100px) clamp(24px,5vw,80px)'}}>
          <div className="grid-2col" style={{maxWidth:1400,margin:'0 auto',display:'grid',gridTemplateColumns:'1fr 1fr',gap:'clamp(40px,6vw,80px)',alignItems:'start'}}>
            <div>
              <div style={{fontSize:'clamp(11px,0.85vw,14px)',letterSpacing:'0.2em',textTransform:'uppercase',fontWeight:700,marginBottom:20,color:C.teal}}>
                <span style={{color:C.orange}}>❋</span> {T.mapLabel}
              </div>
              <h2 style={{fontSize:'clamp(36px,4.5vw,68px)',fontWeight:800,lineHeight:0.95,letterSpacing:'-0.03em',margin:'0 0 28px',color:C.cream}}>
                {T.mapH2a}<br/>
                <span style={{fontWeight:300,fontStyle:'italic',color:C.green}}>{T.mapH2b}</span>
              </h2>
              <div style={{display:'flex',flexDirection:'column',gap:16,marginBottom:32}}>
                <div style={{display:'flex',gap:14,alignItems:'flex-start',padding:'18px 20px',background:`${C.cream}08`,border:`1px solid ${C.cream}12`,borderRadius:14}}>
                  <span style={{fontSize:20,flexShrink:0}}>📍</span>
                  <div>
                    <div style={{fontSize:12,fontWeight:700,textTransform:'uppercase',letterSpacing:'0.12em',color:`${C.cream}55`,marginBottom:4}}>{T.mapAddrLabel}</div>
                    <div style={{fontSize:'clamp(15px,1.2vw,18px)',color:C.cream,fontWeight:600,lineHeight:1.4}}>
                      {T.mapAddr1}<br/>
                      <span style={{fontWeight:400,opacity:0.65,fontSize:'0.88em'}}>{T.mapAddr2}</span>
                    </div>
                  </div>
                </div>
                <div style={{display:'flex',gap:14,alignItems:'flex-start',padding:'18px 20px',background:`${C.cream}08`,border:`1px solid ${C.cream}12`,borderRadius:14}}>
                  <span style={{fontSize:20,flexShrink:0}}>🧭</span>
                  <div>
                    <div style={{fontSize:12,fontWeight:700,textTransform:'uppercase',letterSpacing:'0.12em',color:`${C.cream}55`,marginBottom:4}}>{T.mapGpsLabel}</div>
                    <div style={{fontSize:'clamp(14px,1.1vw,16px)',color:`${C.cream}cc`,fontFamily:'monospace',lineHeight:1.6}}>
                      50°06′14.7″N<br/>14°22′18.2″E
                    </div>
                  </div>
                </div>
              </div>
              <div style={{display:'flex',gap:12,flexWrap:'wrap'}}>
                <a href="https://www.google.com/maps?q=50.104083,14.371722" target="_blank" rel="noopener noreferrer"
                  style={{display:'inline-flex',alignItems:'center',gap:10,padding:'14px 24px',borderRadius:100,
                    background:C.green,color:C.dark,fontSize:14,fontWeight:800,textDecoration:'none',
                    letterSpacing:'0.06em',textTransform:'uppercase'}}>
                  Google Maps ↗
                </a>
                <a href="https://mapy.cz/zakladni?x=14.371722&y=50.104083&z=17" target="_blank" rel="noopener noreferrer"
                  style={{display:'inline-flex',alignItems:'center',gap:10,padding:'14px 24px',borderRadius:100,
                    border:`1.5px solid ${C.cream}22`,color:C.cream,fontSize:14,fontWeight:700,textDecoration:'none',
                    letterSpacing:'0.04em',textTransform:'uppercase',opacity:0.8}}>
                  Mapy.cz ↗
                </a>
              </div>
            </div>

            <div style={{borderRadius:20,overflow:'hidden',border:`2px solid ${C.cream}12`,boxShadow:'0 16px 48px rgba(0,0,0,0.35)',aspectRatio:'1/1',background:C.dark}}>
              <iframe
                title="Herb Garden map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=14.368722%2C50.102083%2C14.374722%2C50.106083&layer=mapnik&marker=50.104083%2C14.371722"
                width="100%" height="100%"
                style={{border:'none',display:'block'}}
                loading="lazy"
              />
            </div>
          </div>
        </section>

        {/* ── Why ──────────────────────────────────────────────────────── */}
        <section style={{background:C.cream,padding:'clamp(60px,8vw,100px) clamp(24px,5vw,80px)'}}>
          <div style={{maxWidth:1400,margin:'0 auto'}}>
            <div style={{fontSize:'clamp(11px,0.85vw,14px)',letterSpacing:'0.2em',textTransform:'uppercase',fontWeight:700,marginBottom:20,color:C.teal}}>
              <span style={{color:C.orange}}>❋</span> {T.whyLabel}
            </div>
            <div className="grid-asymmetric" style={{display:'grid',gridTemplateColumns:'clamp(300px,50%,600px) 1fr',gap:'clamp(40px,6vw,100px)',alignItems:'start'}}>
              <div>
                <h2 style={{fontSize:'clamp(36px,5vw,72px)',fontWeight:800,lineHeight:0.95,letterSpacing:'-0.03em',margin:'0 0 clamp(24px,3vw,36px)',color:C.dark}}>
                  {T.whyH2a}<br/>
                  <span style={{fontWeight:300,fontStyle:'italic',color:C.green}}>{T.whyH2b}</span>
                </h2>
                <p style={{fontSize:'clamp(16px,1.2vw,20px)',lineHeight:1.7,color:`${C.ink}bb`,margin:'0 0 20px'}}>
                  {T.whyP1}
                </p>
                <p style={{fontSize:'clamp(16px,1.2vw,20px)',lineHeight:1.7,color:`${C.ink}bb`,margin:0}}>
                  {T.whyP2}
                </p>
              </div>
              <div style={{display:'flex',flexDirection:'column',gap:20}}>
                {T.whyCards.map(({barva, nadpis, text}, i) => (
                  <div key={i} style={{padding:'clamp(20px,2vw,28px)',borderRadius:16,border:`1.5px solid ${barva}20`,background:`${barva}08`}}>
                    <div style={{display:'flex',gap:10,alignItems:'center',marginBottom:10}}>
                      <div style={{width:8,height:8,borderRadius:'50%',background:barva,boxShadow:`0 0 8px ${barva}`,flexShrink:0}}/>
                      <div style={{fontSize:13,fontWeight:800,textTransform:'uppercase',letterSpacing:'0.1em',color:barva}}>{nadpis}</div>
                    </div>
                    <p style={{fontSize:'clamp(14px,1.1vw,17px)',lineHeight:1.65,color:`${C.ink}bb`,margin:0}}>{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Support the garden ───────────────────────────────────────── */}
        <section style={{background:C.creamDark,padding:'clamp(60px,8vw,100px) clamp(24px,5vw,80px)'}}>
          <div className="grid-2col" style={{maxWidth:1400,margin:'0 auto',display:'grid',gridTemplateColumns:'1fr 0.8fr',gap:'clamp(40px,6vw,80px)',alignItems:'center'}}>
            <div>
              <div style={{fontSize:'clamp(11px,0.85vw,14px)',letterSpacing:'0.2em',textTransform:'uppercase',fontWeight:700,marginBottom:20,color:C.teal}}>
                <span style={{color:C.orange}}>❋</span> {T.supportLabel}
              </div>
              <h2 style={{fontSize:'clamp(36px,5vw,72px)',fontWeight:800,lineHeight:0.95,letterSpacing:'-0.03em',margin:'0 0 clamp(24px,3vw,36px)',color:C.dark}}>
                {T.supportH2a}<br/>
                <span style={{fontWeight:300,fontStyle:'italic',color:C.green}}>{T.supportH2b}</span>
              </h2>
              <p style={{fontSize:'clamp(16px,1.2vw,20px)',lineHeight:1.7,color:`${C.ink}bb`,margin:'0 0 18px',maxWidth:680}}>
                {T.supportP1}
              </p>
              <p style={{fontSize:'clamp(16px,1.2vw,20px)',lineHeight:1.7,color:`${C.ink}bb`,margin:'0 0 24px',maxWidth:680}}>
                {T.supportP2}
              </p>
              <div style={{padding:'clamp(20px,2vw,28px)',borderRadius:18,background:C.cream,border:`1.5px solid ${C.green}24`,maxWidth:680}}>
                <div style={{fontSize:13,fontWeight:800,textTransform:'uppercase',letterSpacing:'0.1em',color:C.green,marginBottom:10}}>
                  {T.supportUseTitle}
                </div>
                <p style={{fontSize:'clamp(14px,1.05vw,17px)',lineHeight:1.7,color:`${C.ink}bb`,margin:0}}>
                  {T.supportUseText}
                </p>
              </div>
            </div>

            <div style={{padding:'clamp(22px,3vw,36px)',borderRadius:24,background:C.cream,boxShadow:'0 24px 80px rgba(15,36,32,0.10)',border:`1.5px solid ${C.ink}10`}}>
              <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:16,marginBottom:18,flexWrap:'wrap'}}>
                <div style={{fontSize:13,fontWeight:800,textTransform:'uppercase',letterSpacing:'0.12em',color:C.orange}}>
                  {T.supportQrLabel}
                </div>
                <div style={{fontSize:13,fontWeight:800,color:C.green,background:`${C.green}14`,padding:'8px 14px',borderRadius:100}}>
                  {T.supportAccountNumber}
                </div>
              </div>
              <div style={{position:'relative',width:'100%',maxWidth:360,margin:'0 auto 20px',aspectRatio:'1/1',borderRadius:18,overflow:'hidden',background:'#fff',border:`1px solid ${C.ink}10`}}>
                <Image src="/zahradka-qr-platba.jpg" alt={T.supportQrAlt} fill sizes="(max-width: 768px) 80vw, 360px" priority unoptimized style={{objectFit:'contain',padding:12}}/>
              </div>
              <div style={{padding:'16px 18px',borderRadius:16,background:C.creamDark,border:`1px solid ${C.ink}10`}}>
                <div style={{fontSize:12,fontWeight:800,textTransform:'uppercase',letterSpacing:'0.12em',color:`${C.ink}66`,marginBottom:6}}>
                  {T.supportAccountLabel}
                </div>
                <div style={{fontSize:'clamp(20px,2vw,30px)',fontWeight:800,color:C.dark,letterSpacing:'0.02em'}}>
                  {T.supportAccountNumber}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Get involved ─────────────────────────────────────────────── */}
        <section style={{background:C.dark,padding:'clamp(60px,8vw,100px) clamp(24px,5vw,80px)'}}>
          <div className="grid-2col" style={{maxWidth:1400,margin:'0 auto',display:'grid',gridTemplateColumns:'1fr 1fr',gap:'clamp(40px,6vw,80px)',alignItems:'start'}}>
            <div>
              <div style={{fontSize:'clamp(11px,0.85vw,14px)',letterSpacing:'0.2em',textTransform:'uppercase',fontWeight:700,marginBottom:20,color:C.teal}}>
                <span style={{color:C.orange}}>❋</span> {T.involvedLabel}
              </div>
              <h2 style={{fontSize:'clamp(36px,5vw,72px)',fontWeight:800,lineHeight:0.95,letterSpacing:'-0.03em',margin:'0 0 24px',color:C.cream}}>
                {T.involvedH2a}<br/>
                <span style={{fontWeight:300,fontStyle:'italic',color:C.green}}>{T.involvedH2b}</span>
              </h2>
              <div style={{display:'flex',flexDirection:'column',gap:12}}>
                {T.involvedPoints.map((item, i) => (
                  <div key={i} style={{display:'flex',gap:12,alignItems:'flex-start'}}>
                    <div style={{width:6,height:6,borderRadius:'50%',background:C.green,flexShrink:0,marginTop:7,boxShadow:`0 0 6px ${C.green}`}}/>
                    <p style={{fontSize:'clamp(15px,1.1vw,18px)',lineHeight:1.6,color:`${C.cream}cc`,margin:0}}>{item}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <ContactForm T={T}/>
            </div>
          </div>
        </section>

        {/* ── Events ───────────────────────────────────────────────────── */}
        {akce.length > 0 && (
          <section style={{background:C.dark,padding:'0 clamp(24px,5vw,80px) clamp(60px,8vw,100px)'}}>
            <div style={{maxWidth:1400,margin:'0 auto'}}>
              <div style={{height:1,background:`${C.cream}12`,marginBottom:'clamp(40px,5vw,72px)'}}/>
              <div style={{fontSize:'clamp(11px,0.85vw,14px)',letterSpacing:'0.2em',textTransform:'uppercase',fontWeight:700,marginBottom:20,color:C.yellow}}>
                <span style={{color:C.orange}}>❋</span> {T.eventsLabel}
              </div>
              <h2 style={{fontSize:'clamp(32px,4.5vw,68px)',fontWeight:800,lineHeight:0.95,letterSpacing:'-0.03em',margin:'0 0 clamp(32px,4vw,56px)',color:C.cream}}>
                {T.eventsCount(akce.length)}<span style={{color:C.orange}}>.</span>
              </h2>
              <div style={{display:'flex',flexDirection:'column',gap:12}}>
                {akce.map((a, i) => {
                  const dt = formatDate(a.datum)
                  const probehl = new Date(a.datum) < new Date()
                  return (
                    <div key={a._id} style={{
                      background:`${C.cream}05`,border:`1.5px solid ${C.cream}12`,borderRadius:18,
                      padding:'clamp(20px,2.5vw,32px)',
                      display:'grid',gridTemplateColumns:'auto auto 1fr auto',gap:'clamp(16px,2vw,36px)',alignItems:'center',
                    }}>
                      <div style={{fontSize:'clamp(14px,1.3vw,20px)',fontWeight:800,color:C.yellow,fontFamily:'monospace'}}>
                        {String(i+1).padStart(2,'0')}
                      </div>
                      <div style={{textAlign:'center',minWidth:64}}>
                        <div style={{fontSize:'clamp(28px,2.8vw,44px)',fontWeight:800,lineHeight:1,color:C.orange}}>{dt.den}</div>
                        <div style={{fontSize:10,letterSpacing:'0.15em',fontWeight:700,color:C.yellow}}>{dt.mesic} {dt.rok}</div>
                      </div>
                      <div>
                        <h3 style={{fontSize:'clamp(17px,1.6vw,24px)',fontWeight:800,lineHeight:1.2,margin:'0 0 4px',color:C.cream}}>{a.nazev}</h3>
                        {a.misto && <div style={{fontSize:13,color:`${C.cream}88`}}>📍 {a.misto}</div>}
                      </div>
                      <div style={{fontSize:11,letterSpacing:'0.1em',textTransform:'uppercase',fontWeight:700,
                        color: probehl ? `${C.cream}55` : C.green}}>
                        {probehl ? T.eventsPast : T.eventsUpcoming}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </section>
        )}

        {/* ── Behind the scenes ────────────────────────────────────────── */}
        <section style={{background:C.cream,padding:'clamp(60px,8vw,100px) clamp(24px,5vw,80px)'}}>
          <div style={{maxWidth:1400,margin:'0 auto'}}>
            <div style={{fontSize:'clamp(11px,0.85vw,14px)',letterSpacing:'0.2em',textTransform:'uppercase',fontWeight:700,marginBottom:20,color:C.teal}}>
              <span style={{color:C.orange}}>❋</span> {T.behindLabel}
            </div>
            <h2 style={{fontSize:'clamp(32px,4.5vw,68px)',fontWeight:800,lineHeight:0.95,letterSpacing:'-0.03em',margin:'0 0 clamp(36px,5vw,64px)',color:C.dark}}>
              {T.behindH2a}<br/>
              <span style={{fontWeight:300,fontStyle:'italic',color:C.green}}>{T.behindH2b}</span>
            </h2>

            <div style={{marginBottom:'clamp(48px,6vw,80px)'}}>
              <div style={{fontSize:'clamp(12px,0.9vw,14px)',letterSpacing:'0.15em',textTransform:'uppercase',fontWeight:700,color:`${C.ink}55`,marginBottom:20}}>
                {T.constructionLabel}
              </div>
              <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill, minmax(min(200px,100%),1fr))',gap:16}}>
                {T.constructionCards.map(({icon, nazev, popis, barva}, i) => (
                  <div key={i} style={{
                    padding:'clamp(20px,2vw,28px)',
                    borderRadius:16,
                    background:`${barva}08`,
                    border:`1.5px solid ${barva}20`,
                  }}>
                    <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:12}}>
                      <span style={{fontSize:24}}>{icon}</span>
                      <div style={{fontSize:'clamp(13px,1.05vw,15px)',fontWeight:800,color:barva,textTransform:'uppercase',letterSpacing:'0.08em'}}>{nazev}</div>
                    </div>
                    <p style={{fontSize:'clamp(13px,0.95vw,15px)',lineHeight:1.7,color:`${C.ink}bb`,margin:0}}>{popis}</p>
                  </div>
                ))}
              </div>
            </div>

            <div style={{paddingTop:'clamp(36px,4vw,52px)',borderTop:`1.5px solid ${C.ink}10`}}>
              <div style={{fontSize:'clamp(12px,0.9vw,14px)',letterSpacing:'0.15em',textTransform:'uppercase',fontWeight:700,color:`${C.ink}55`,marginBottom:20}}>
                {T.sourcesLabel}
              </div>
              <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill, minmax(min(260px,100%),1fr))',gap:16}}>
                {T.sourceCards.map(({emoji, nazev, popis}, i) => (
                  <div key={i} style={{
                    padding:'clamp(20px,2vw,28px)',
                    borderRadius:16,
                    background:C.creamDark,
                    border:`1px solid ${C.ink}10`,
                  }}>
                    <span style={{fontSize:26,display:'block',marginBottom:12}}>{emoji}</span>
                    <div style={{fontSize:'clamp(14px,1.1vw,17px)',fontWeight:800,color:C.dark,marginBottom:8,lineHeight:1.2}}>{nazev}</div>
                    <p style={{fontSize:'clamp(13px,0.95vw,15px)',lineHeight:1.65,color:C.ink,margin:0,opacity:0.68}}>{popis}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── EU acknowledgements ───────────────────────────────────────── */}
        <section style={{background:C.creamDark,padding:'clamp(40px,5vw,72px) clamp(24px,5vw,80px)'}}>
          <div style={{maxWidth:1400,margin:'0 auto'}}>
            <div style={{height:1,background:`${C.ink}15`,marginBottom:'clamp(28px,3.5vw,48px)'}}/>
            <p style={{fontSize:'clamp(13px,1vw,16px)',color:`${C.ink}88`,margin:'0 0 clamp(24px,3vw,36px)',lineHeight:1.65}}>
              {T.euTextPre} <strong style={{color:C.ink}}>{T.euOrgName}</strong> {T.euTextMid} <strong style={{color:C.ink}}>{T.euProgName}</strong>.
            </p>
            <div style={{display:'flex',gap:'clamp(16px,2.5vw,32px)',alignItems:'center',flexWrap:'wrap'}}>
              <Image src="/logoeu.png" alt="European Union" width={160} height={52} style={{height:52,width:'auto',objectFit:'contain'}}/>
              <Image src="/logoesc.png" alt="European Solidarity Corps" width={180} height={60} style={{height:60,width:'auto',objectFit:'contain'}}/>
              <Image src="/logodzs.png" alt="DZS" width={200} height={48} style={{height:48,width:'auto',objectFit:'contain'}}/>
              <Image src="/czulogo.png" alt="Czech University of Life Sciences" width={160} height={44} style={{height:44,width:'auto',objectFit:'contain'}}/>
              <Image src="/logopraha6.png" alt="Praha 6" width={120} height={44} style={{height:44,width:'auto',objectFit:'contain'}}/>
            </div>
            <p style={{fontSize:11,color:`${C.ink}55`,margin:'clamp(16px,2vw,24px) 0 0',lineHeight:1.6,maxWidth:700}}>
              {T.euDisclaimer}
            </p>
          </div>
        </section>

      </main>

      {activeHerb && (
        <HerbModal herb={activeHerb} planterColor={selectedTruhlík?.barvaHex ?? C.green} onClose={() => setActiveHerb(null)} onRecipes={handleRecipes} isEN={isEN} T={T}/>
      )}
    </>
  )
}

export default BylinkoveZahradyClient
