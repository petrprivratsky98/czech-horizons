'use client'

import styles from './PrahaBezOdpadkuPage.module.css'

export default function PrahaBezOdpadkuEventCard({event}) {
  return (
    <article className={`${styles.event} local-project-event-card`}>
      <span className={`${styles.eventIndex} local-project-event-index`} aria-hidden="true">{event.index}</span>
      <time className={`${styles.eventDate} local-project-event-date`} dateTime={event.dateTime || undefined} aria-label={event.fullDate}>{event.dateText}</time>
      <div className={`${styles.eventContent} local-project-event-content`}>
        <h3>{event.title}</h3>
        {event.location && <p className={styles.location}>⌖ {event.location}</p>}
        {event.description && <p className={styles.eventDescription}>{event.description}</p>}
      </div>
      <span className={`${styles.eventStatus} local-project-event-status`}>{event.status}</span>
    </article>
  )
}
