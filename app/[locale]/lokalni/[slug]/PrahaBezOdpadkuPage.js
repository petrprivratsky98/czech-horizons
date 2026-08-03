import {PortableText} from '@portabletext/react'
import Footer from '@/app/components/Footer'
import Nav from '@/app/components/Nav'
import {Link} from '@/i18n/navigation'
import {urlFor} from '@/sanity/imageUrl'
import PrahaBezOdpadkuEventCard from './PrahaBezOdpadkuEventCard'
import styles from './PrahaBezOdpadkuPage.module.css'

const COPY = {
  cs: {
    projectCaption: 'Praha · komunita · viditelná změna',
    activeSince: 'Aktivní od',
    storyLabel: 'O projektu',
    storyHeading: 'Záleží nám na místě, kde žijeme.',
    pillars: [
      ['Konkrétní místo', 'Začínáme tam, kde je změna opravdu potřeba a kde může společná práce přinést viditelný výsledek.'],
      ['Místní komunita', 'Zapojujeme sousedy, školy, mladé lidi i rodiny. Každý může přispět podle svých možností.'],
      ['Zkušenost dál', 'Sdílíme praktické know-how, aby podobnou akci mohl bezpečně uspořádat kdokoliv další.'],
    ],
    galleryAlts: ['Komunitní úklid v Praze', 'Výsledek společného úklidu'],
    eventsHeading: 'Co už máme za sebou',
    guideLabel: 'Uspořádejte vlastní úklid',
    guideHeading: 'Naše zkušenosti. Váš komunitní úklid.',
    guideDescription: 'Praktický průvodce vás provede přípravou, komunikací, bezpečností i samotným průběhem akce.',
    guideButton: 'Stáhnout průvodce (PDF)',
    guideNote: '20 stran · 4 praktické šablony · PDF zdarma',
    guideListHeading: 'Co v něm najdete',
    guideFeatures: ['Čtyřtýdenní plán přípravy', 'Seznam vybavení a bezpečnostní checklist', 'Vzorový harmonogram a briefing'],
  },
  en: {
    projectCaption: 'Prague · community · visible change',
    activeSince: 'Active since',
    storyLabel: 'About the project',
    storyHeading: 'We care about the place where we live.',
    pillars: [
      ['A specific place', 'We start where change is truly needed and where working together can deliver a visible result.'],
      ['The local community', 'We bring together neighbours, schools, young people and families. Everyone can contribute in their own way.'],
      ['Sharing experience', 'We share practical know-how so that anyone else can safely organize a similar event.'],
    ],
    galleryAlts: ['Community cleanup in Prague', 'The result of a community cleanup'],
    eventsHeading: 'What we have accomplished',
    guideLabel: 'Organize your own cleanup',
    guideHeading: 'Our experience. Your community cleanup.',
    guideDescription: 'This practical guide takes you through preparation, communication, safety and running the cleanup itself.',
    guideButton: 'Download the guide (PDF)',
    guideNote: 'The guide is currently available in Czech.',
    guideListHeading: 'What you will find inside',
    guideFeatures: ['A four-week preparation plan', 'Equipment and safety checklists', 'A sample schedule and briefing'],
  },
}

function localized(valueCs, valueEn, locale) {
  const hasEnglishValue = Array.isArray(valueEn) ? valueEn.length > 0 : Boolean(valueEn)
  return locale === 'en' && hasEnglishValue ? valueEn : valueCs
}

function validImage(image) {
  return Boolean(image?.asset?._ref)
}

function imageRef(image) {
  return image?.asset?._ref
}

function getGalleryImages(projekt) {
  const candidates = [
    ...(projekt.galerie ?? []).filter(validImage),
    ...(projekt.akce ?? []).map((event) => event?.fotka).filter(validImage),
  ]

  return candidates.filter((image, index) => (
    candidates.findIndex((candidate) => imageRef(candidate) === imageRef(image)) === index
  )).slice(0, 2)
}

function getStartYear(value) {
  const match = String(value ?? '').match(/\b(?:19|20)\d{2}\b/)
  return match?.[0] ?? value
}

function projectTitleWithSoftBreak(title) {
  const breakAt = title.search(/odpad/i)
  if (breakAt <= 0) return title

  return (
    <>
      {title.slice(0, breakAt)}
      <wbr />
      {title.slice(breakAt)}
    </>
  )
}

export default function PrahaBezOdpadkuPage({projekt, locale, labels}) {
  const copy = COPY[locale] ?? COPY.cs
  const title = localized(projekt.nazev, projekt.nazev_en, locale)
  const subtitle = localized(projekt.podnadpis, projekt.podnadpis_en, locale)
  const story = localized(projekt.popis, projekt.popis_en, locale)
  const hasEnglishStory = Array.isArray(projekt.popis_en) && projekt.popis_en.length > 0
  const storyLanguage = locale === 'en' && hasEnglishStory ? 'en' : 'cs'
  const storyCopy = COPY[storyLanguage]
  const storyBlocks = Array.isArray(story) ? story : []
  const events = projekt.akce ?? []
  const gallery = getGalleryImages(projekt)
  const mainImageUrl = validImage(projekt.hlavniFotka)
    ? urlFor(projekt.hlavniFotka).width(1800).height(1000).fit('crop').url()
    : null
  const stats = [
    [labels.statEvents, projekt.statPocetAkci ?? events.length],
    [labels.statParticipants, projekt.statPocetUcastniku],
    [copy.activeSince, getStartYear(projekt.obdobiOd)],
  ].filter(([, value]) => value !== undefined && value !== null && value !== '')

  return (
    <main className={styles.page} data-pbo-layout="refined-hybrid">
      <Nav lightBackground />

      <header className={`${styles.wrap} ${styles.hero}`}>
        <Link className={styles.back} href="/#lokalni">{labels.back}</Link>
        <div className={styles.heroTop}>
          <div>
            <div className={styles.eyebrow}>{labels.label}</div>
            <h1 aria-label={title}>{projectTitleWithSoftBreak(title)}</h1>
          </div>
          {subtitle && <p className={styles.heroIntro}>{subtitle}</p>}
        </div>

        {mainImageUrl ? (
          <figure className={styles.heroMedia}>
            <div
              className={styles.coverImage}
              role="img"
              aria-label={`${title} — ${subtitle || labels.label}`}
              style={{backgroundImage: `url("${mainImageUrl}")`}}
            />
            <figcaption>{copy.projectCaption}</figcaption>
          </figure>
        ) : (
          <div className={styles.heroFallback} aria-hidden="true" />
        )}

        <dl className={styles.stats}>
          {stats.map(([label, value]) => (
            <div className={styles.stat} key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <section className={styles.story} aria-labelledby="pbo-story-heading" data-story-layout="editorial-flow">
        <div className={styles.wrap}>
          <div lang={storyLanguage}>
            <div className={styles.storyHead}>
              <div>
                <div className={styles.eyebrow}>{storyCopy.storyLabel}</div>
                <h2 id="pbo-story-heading">{storyCopy.storyHeading}</h2>
              </div>
              {storyBlocks.length > 0 && (
                <div className={styles.portableStory} data-story-content="portable-text">
                  <PortableText value={storyBlocks} />
                </div>
              )}
            </div>

            <div className={styles.pillars}>
              {storyCopy.pillars.map(([heading, body], index) => (
                <article className={styles.pillar} key={heading}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <h3>{heading}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>

          {gallery.length > 0 && (
            <div className={`${styles.gallery} ${gallery.length === 1 ? styles.gallerySingle : ''}`} aria-label={labels.galleryLabel}>
              {gallery.map((image, index) => (
                <figure key={imageRef(image)}>
                  <div
                    className={styles.coverImage}
                    role="img"
                    aria-label={copy.galleryAlts[index]}
                    style={{backgroundImage: `url("${urlFor(image).width(1200).height(850).fit('crop').url()}")`}}
                  />
                </figure>
              ))}
            </div>
          )}
        </div>
      </section>

      {events.length > 0 && (
        <section className={styles.events} aria-labelledby="pbo-events-heading">
          <div className={styles.wrap}>
            <div className={styles.eyebrow}>{labels.eventsLabel}</div>
            <h2 id="pbo-events-heading">{copy.eventsHeading}</h2>
            <div className={styles.eventList}>
              {events.map((event, index) => {
                const date = event.datum ? new Date(event.datum) : null
                const validDate = date && !Number.isNaN(date.getTime())
                const eventTitle = localized(event.nazev, event.nazev_en, locale)
                const eventDescription = localized(event.popis, event.popis_en, locale)
                const isPast = validDate ? date < new Date() : false
                const dateText = validDate
                  ? new Intl.DateTimeFormat(locale === 'en' ? 'en-GB' : 'cs-CZ', {day: '2-digit', month: '2-digit'}).format(date)
                  : ''
                const fullDate = validDate
                  ? new Intl.DateTimeFormat(locale === 'en' ? 'en-GB' : 'cs-CZ', {dateStyle: 'long'}).format(date)
                  : ''

                return (
                  <PrahaBezOdpadkuEventCard
                    key={event._id ?? `${eventTitle}-${index}`}
                    event={{
                      index: String(index + 1).padStart(2, '0'),
                      dateTime: event.datum,
                      fullDate,
                      dateText,
                      title: eventTitle,
                      location: event.misto,
                      description: eventDescription,
                      status: isPast ? labels.statusDone : labels.statusUpcoming,
                    }}
                  />
                )
              })}
            </div>
          </div>
        </section>
      )}

      <section className={styles.guide} aria-labelledby="pbo-guide-heading">
        <div className={`${styles.wrap} ${styles.guideCard}`}>
          <div className={styles.guideCopy}>
            <div className={styles.eyebrow}>{copy.guideLabel}</div>
            <h2 id="pbo-guide-heading">{copy.guideHeading}</h2>
            <p>{copy.guideDescription}</p>
            <a className={styles.download} href="/downloads/jak-usporadat-komunitni-uklid-czech-horizons.pdf" download>
              {copy.guideButton} <span aria-hidden="true">↓</span>
            </a>
            <small>{copy.guideNote}</small>
          </div>
          <div className={styles.guideList}>
            <h3>{copy.guideListHeading}</h3>
            <ul>
              {copy.guideFeatures.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
