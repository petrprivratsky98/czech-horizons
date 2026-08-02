'use client'
import {C} from '@/app/components/Colors'
import {Link} from '@/i18n/navigation'

export default function Error({error, reset}) {
  return (
    <main style={{minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '80px 24px', background: C.cream}}>
      <div style={{textAlign: 'center', maxWidth: 600}}>
        <div style={{fontSize: 13, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: C.orange, marginBottom: 16}}>Chyba stránky</div>
        <h1 style={{fontSize: 'clamp(28px, 3.5vw, 48px)', fontWeight: 800, color: C.dark, marginBottom: 16}}>
          Stránka se nepodařila načíst
        </h1>
        <p style={{fontSize: 18, color: `${C.ink}aa`, marginBottom: 12}}>
          Při načítání tohoto projektu nastala chyba.
        </p>
        {error?.message && (
          <pre style={{
            fontSize: 12, color: `${C.ink}77`, background: `${C.ink}08`,
            borderRadius: 8, padding: '12px 16px', marginBottom: 24,
            textAlign: 'left', whiteSpace: 'pre-wrap', wordBreak: 'break-all',
          }}>{error.message}</pre>
        )}
        <div style={{display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap'}}>
          <button onClick={reset} style={{
            padding: '14px 28px', borderRadius: 100, background: C.orange,
            color: C.cream, fontWeight: 700, fontSize: 15, border: 'none', cursor: 'pointer',
          }}>Zkusit znovu</button>
          <Link href="/" style={{
            padding: '14px 28px', borderRadius: 100, background: `${C.ink}12`,
            color: C.dark, fontWeight: 700, fontSize: 15, textDecoration: 'none',
            display: 'inline-block',
          }}>← Zpět na homepage</Link>
        </div>
      </div>
    </main>
  )
}
