export const revalidate = 10
import {getTranslations} from 'next-intl/server'
import {C} from '@/app/components/Colors'
import {client} from '@/sanity/client'
import {lokalniProjektDetailQuery} from '@/sanity/queries'
import {urlFor} from '@/sanity/imageUrl'
import {PortableText} from '@portabletext/react'
import Nav from '@/app/components/Nav'
import Footer from '@/app/components/Footer'
import {Link} from '@/i18n/navigation'
import PrahaBezOdpadkuPage from './PrahaBezOdpadkuPage'

export default async function LokalniProjektDetail({params}) {
  const {locale, slug} = await params
  const t = await getTranslations('lokalniDetail')
  let projekt
  try {
    projekt = await client.fetch(lokalniProjektDetailQuery, {slug})
  } catch (err) {
    throw new Error(`Sanity fetch failed for slug "${slug}": ${err.message}`)
  }

  if (!projekt) {
    return (
      <main>
        <Nav />
        <section style={{minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '80px 24px', background: C.cream}}>
          <div style={{textAlign: 'center'}}>
            <h1 style={{fontSize: 'clamp(32px, 4vw, 56px)', fontWeight: 800, color: C.dark, marginBottom: 16}}>{t('notFoundTitle')}</h1>
            <p style={{fontSize: 18, color: `${C.ink}aa`, marginBottom: 32}}>{t('notFoundDesc')}</p>
            <Link href="/#lokalni" style={{
              display: 'inline-block', padding: '16px 32px', background: C.orange,
              color: C.cream, borderRadius: 100, textDecoration: 'none', fontWeight: 700,
            }}>{t('notFoundBack')}</Link>
          </div>
        </section>
      </main>
    )
  }

  if (slug === 'prahabezodpadku') {
    return PrahaBezOdpadkuPage({
      projekt,
      locale,
      labels: {
        back: t('back'),
        label: t('label'),
        statEvents: t('statEvents'),
        statParticipants: t('statParticipants'),
        eventsLabel: t('eventsLabel'),
        galleryLabel: t('galleryLabel'),
        statusDone: t('statusDone'),
        statusUpcoming: t('statusUpcoming'),
      },
    })
  }

  const hlavniFotkaUrl = projekt.hlavniFotka?.asset?._ref
    ? urlFor(projekt.hlavniFotka).width(1600).height(900).url()
    : null
  const galerie = (projekt.galerie ?? []).filter((obrazek) => obrazek?.asset?._ref)
  const months = t.raw('months')

  const formatDate = (dateStr) => {
    if (!dateStr) return ''
    const d = new Date(dateStr)
    return `${months[d.getMonth()]} ${d.getFullYear()}`
  }

  const obdobi = `${formatDate(projekt.obdobiOd)} — ${formatDate(projekt.obdobiDo)}`
  const showCleanupGuide = slug === 'prahabezodpadku'
  const cleanupGuide = locale === 'en' ? {
    label: 'Organize your own cleanup',
    title: 'Want to create a similar event?',
    description: 'Download our practical guide based on the experience of #PrahaBezOdpadků. It covers planning, cooperation with the municipality, promotion, safety and four ready-to-use templates.',
    note: 'The guide is currently available in Czech.',
    button: 'Download the guide (PDF)',
    features: ['A four-week preparation plan', 'Equipment and safety checklists', 'A sample schedule and briefing'],
  } : {
    label: 'Uspořádejte vlastní úklid',
    title: 'Chcete vytvořit podobnou akci?',
    description: 'Stáhněte si praktického průvodce, který vznikl ze zkušeností projektu #PrahaBezOdpadků. Provede vás přípravou, domluvou s městem, propagací, bezpečností i zakončením akce.',
    note: '20 stran · 4 praktické šablony · PDF zdarma',
    button: 'Stáhnout průvodce (PDF)',
    features: ['Plán přípravy na čtyři týdny', 'Checklist vybavení a bezpečnosti', 'Vzorový harmonogram a briefing'],
  }

  return (
    <main>
      <Nav />

      {/* Hero */}
      <section style={{
        background: C.cream, color: C.ink,
        padding: 'clamp(100px, 12vw, 180px) clamp(24px, 5vw, 80px) clamp(40px, 5vw, 80px)',
      }}>
        <div style={{maxWidth: 1400, margin: '0 auto'}}>
          <Link href="/#lokalni" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            fontSize: 14, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase',
            color: C.teal, textDecoration: 'none', marginBottom: 32,
          }}>{t('back')}</Link>

          <div style={{fontSize: 'clamp(12px, 0.9vw, 15px)', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 700, marginBottom: 20, color: C.orange}}>
            ❋ {t('label')}
          </div>

          <h1 style={{
            fontSize: 'clamp(40px, 5.5vw, 88px)', fontWeight: 800, lineHeight: 0.95,
            letterSpacing: '-0.03em', margin: '0 0 24px', color: C.dark,
          }}>{projekt.nazev_en || projekt.nazev}</h1>

          {(projekt.podnadpis_en || projekt.podnadpis) && (
            <p style={{fontSize: 'clamp(18px, 1.5vw, 26px)', color: `${C.ink}bb`, margin: '0 0 32px', maxWidth: 900, lineHeight: 1.5}}>
              {projekt.podnadpis_en || projekt.podnadpis}
            </p>
          )}

          <div style={{display: 'inline-block', padding: '8px 20px', borderRadius: 100, background: `${C.teal}15`, color: C.teal, fontSize: 14, fontWeight: 700, letterSpacing: '0.05em'}}>
            📅 {obdobi}
          </div>
        </div>
      </section>

      {/* Fotka */}
      {hlavniFotkaUrl && (
        <div style={{padding: '0 clamp(24px, 5vw, 80px)', background: C.cream}}>
          <div style={{maxWidth: 1400, margin: '0 auto'}}>
            <div style={{
              height: 'clamp(220px, 30vw, 420px)',
              backgroundImage: `url(${hlavniFotkaUrl})`,
              backgroundSize: 'cover', backgroundPosition: 'center',
              borderRadius: 24,
            }} />
          </div>
        </div>
      )}

      {/* Stats */}
      <section style={{background: C.cream, padding: 'clamp(40px, 5vw, 80px) clamp(24px, 5vw, 80px)'}}>
        <div style={{maxWidth: 1400, margin: '0 auto'}}>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 24}}>
            {projekt.statPocetAkci !== undefined && (
              <div style={{padding: 'clamp(24px, 2.5vw, 40px)', background: C.creamDark, borderRadius: 20}}>
                <div style={{fontSize: 'clamp(11px, 0.85vw, 14px)', letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 700, color: C.teal, marginBottom: 8}}>{t('statEvents')}</div>
                <div style={{fontSize: 'clamp(40px, 4vw, 72px)', fontWeight: 800, lineHeight: 1, color: C.orange}}>{projekt.statPocetAkci}</div>
              </div>
            )}
            {projekt.statPocetUcastniku !== undefined && (
              <div style={{padding: 'clamp(24px, 2.5vw, 40px)', background: C.creamDark, borderRadius: 20}}>
                <div style={{fontSize: 'clamp(11px, 0.85vw, 14px)', letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 700, color: C.teal, marginBottom: 8}}>{t('statParticipants')}</div>
                <div style={{fontSize: 'clamp(40px, 4vw, 72px)', fontWeight: 800, lineHeight: 1, color: C.green}}>{projekt.statPocetUcastniku}</div>
              </div>
            )}
            {projekt.status && (
              <div style={{padding: 'clamp(24px, 2.5vw, 40px)', background: C.creamDark, borderRadius: 20}}>
                <div style={{fontSize: 'clamp(11px, 0.85vw, 14px)', letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 700, color: C.teal, marginBottom: 8}}>{t('statStatus')}</div>
                <div style={{fontSize: 'clamp(20px, 1.8vw, 28px)', fontWeight: 800, lineHeight: 1.2, color: C.dark}}>{projekt.status}</div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Popis */}
      {projekt.popis_en || projekt.popis ? (
        <section style={{background: C.cream, padding: 'clamp(40px, 5vw, 80px) clamp(24px, 5vw, 80px)'}}>
          <div style={{maxWidth: 900, margin: '0 auto'}}>
            <div style={{fontSize: 'clamp(16px, 1.25vw, 20px)', lineHeight: 1.7, color: `${C.ink}cc`}}>
              <PortableText value={projekt.popis_en || projekt.popis} />
            </div>
          </div>
        </section>
      ) : null}

      {/* Akce */}
      {projekt.akce && projekt.akce.length > 0 && (
        <section style={{background: C.dark, color: C.cream, padding: 'clamp(60px, 8vw, 120px) clamp(24px, 5vw, 80px)'}}>
          <div style={{maxWidth: 1400, margin: '0 auto'}}>
            <div style={{fontSize: 'clamp(12px, 0.9vw, 16px)', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 700, marginBottom: 20, color: C.yellow}}>
              <span style={{color: C.orange}}>❋</span> {t('eventsLabel')}
            </div>
            <h2 style={{fontSize: 'clamp(36px, 5vw, 72px)', fontWeight: 800, lineHeight: 0.95, letterSpacing: '-0.03em', margin: '0 0 48px', color: C.cream}}>
              {projekt.akce.length}<span style={{color: C.orange}}>.</span>
            </h2>

            <div style={{display: 'grid', gap: 16}}>
              {projekt.akce.map((a, i) => {
                const d = new Date(a.datum)
                const den = d.getDate()
                const mesic = ['LED', 'ÚN', 'BŘE', 'DUB', 'KVĚ', 'ČVN', 'ČVC', 'SRP', 'ZÁŘ', 'ŘÍJ', 'LIS', 'PRO'][d.getMonth()]
                const rok = d.getFullYear()
                const status = new Date(a.datum) < new Date() ? t('statusDone') : t('statusUpcoming')

                return (
                  <div key={a._id} className="local-project-event-card" style={{
                    background: `${C.cream}06`,
                    border: `1.5px solid ${C.cream}15`,
                    borderRadius: 20,
                    padding: 'clamp(24px, 2.5vw, 36px)',
                    display: 'grid', gridTemplateColumns: 'auto auto 1fr auto', gap: 'clamp(20px, 2.5vw, 40px)',
                    alignItems: 'center',
                  }}>
                    <div className="local-project-event-index" style={{fontSize: 'clamp(16px, 1.5vw, 22px)', fontWeight: 800, color: C.yellow, fontFamily: 'monospace'}}>
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <div className="local-project-event-date" style={{textAlign: 'center', minWidth: 72}}>
                      <div style={{fontSize: 'clamp(32px, 3vw, 48px)', fontWeight: 800, lineHeight: 1, color: C.orange}}>{den}</div>
                      <div style={{fontSize: 11, letterSpacing: '0.15em', fontWeight: 700, color: C.yellow}}>{mesic} {rok}</div>
                    </div>
                    <div className="local-project-event-content" style={{minWidth: 0}}>
                      <h3 style={{fontSize: 'clamp(20px, 1.8vw, 28px)', fontWeight: 800, lineHeight: 1.2, margin: '0 0 6px', color: C.cream}}>{a.nazev_en || a.nazev}</h3>
                      {a.misto && <div style={{fontSize: 14, color: `${C.cream}99`}}>📍 {a.misto}</div>}
                    </div>
                    <div className="local-project-event-status" style={{fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 700, color: new Date(a.datum) < new Date() ? `${C.cream}66` : C.green}}>
                      {status}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* Průvodce komunitním úklidem */}
      {showCleanupGuide && (
        <section style={{background: C.creamDark, padding: 'clamp(60px, 8vw, 120px) clamp(24px, 5vw, 80px)'}}>
          <div style={{
            maxWidth: 1200, margin: '0 auto', background: C.cream, borderRadius: 28,
            padding: 'clamp(28px, 5vw, 72px)', display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 'clamp(32px, 5vw, 72px)', alignItems: 'center',
            border: `1px solid ${C.dark}12`,
          }}>
            <div>
              <div style={{fontSize: 13, letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 800, color: C.orange, marginBottom: 18}}>
                ❋ {cleanupGuide.label}
              </div>
              <h2 style={{fontSize: 'clamp(34px, 4vw, 60px)', fontWeight: 800, lineHeight: 1.02, letterSpacing: '-0.035em', color: C.dark, margin: '0 0 24px'}}>
                {cleanupGuide.title}
              </h2>
              <p style={{fontSize: 'clamp(16px, 1.25vw, 20px)', lineHeight: 1.7, color: `${C.ink}cc`, margin: '0 0 30px'}}>
                {cleanupGuide.description}
              </p>
              <a
                href="/downloads/jak-usporadat-komunitni-uklid-czech-horizons.pdf"
                download
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 10,
                  padding: '16px 26px', background: C.orange, color: C.cream,
                  borderRadius: 999, textDecoration: 'none', fontWeight: 800,
                  boxShadow: `0 10px 30px ${C.orange}30`,
                }}
              >
                ↓ {cleanupGuide.button}
              </a>
              <div style={{fontSize: 13, color: `${C.ink}88`, marginTop: 14}}>{cleanupGuide.note}</div>
            </div>

            <div style={{background: C.dark, borderRadius: 22, padding: 'clamp(24px, 3vw, 40px)', color: C.cream}}>
              <div style={{fontSize: 12, letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 800, color: C.yellow, marginBottom: 22}}>
                PDF · Czech Horizons
              </div>
              <div style={{fontSize: 'clamp(30px, 3.5vw, 48px)', lineHeight: 1.04, fontWeight: 800, marginBottom: 30}}>
                Jak uspořádat<br />komunitní úklid
              </div>
              <div style={{display: 'grid', gap: 14}}>
                {cleanupGuide.features.map((feature) => (
                  <div key={feature} style={{display: 'flex', alignItems: 'flex-start', gap: 12, color: `${C.cream}dd`}}>
                    <span style={{color: C.green, fontWeight: 800}}>✓</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Galerie */}
      {galerie.length > 0 && (
        <section style={{background: C.cream, padding: 'clamp(60px, 8vw, 120px) clamp(24px, 5vw, 80px)'}}>
          <div style={{maxWidth: 1400, margin: '0 auto'}}>
            <div style={{fontSize: 'clamp(12px, 0.9vw, 16px)', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 700, marginBottom: 20, color: C.orange}}>
              ❋ {t('galleryLabel')}
            </div>
            <h2 style={{fontSize: 'clamp(32px, 4vw, 56px)', fontWeight: 800, lineHeight: 0.95, letterSpacing: '-0.02em', margin: '0 0 40px', color: C.dark}}>
              {t('galleryHeading')}<span style={{color: C.orange}}>.</span>
            </h2>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16}}>
              {galerie.map((obr, i) => (
                <div key={i} style={{
                  aspectRatio: '4 / 3',
                  backgroundImage: `url(${urlFor(obr).width(800).url()})`,
                  backgroundSize: 'cover', backgroundPosition: 'center',
                  borderRadius: 16,
                }} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </main>
  )
}
