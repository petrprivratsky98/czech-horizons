import Image from 'next/image';
import styles from './NavodSekce.module.css';

const PDF = '/zahradka/navod-bylinkova-zahrada.pdf';

const TEXTY = {
  cs: {
    nadpis: 'Postavte si',
    nadpisKurziva: 'vlastní zahrádku.',
    perex:
      'Všechno, co jsme se naučili na Hanspaulce, jsme sbalili do jednoho návodu. Od domluvy s\u00a0městem po první sklizeň.',
    body: [
      'Nákupní seznam na jeden truhlík',
      'Které bylinky k\u00a0sobě sázet a\u00a0jak daleko',
      'Co bychom dnes udělali jinak',
    ],
    tlacitko: 'Stáhnout návod',
    poznamka: 'PDF, 6 stran, zdarma',
    sacek: ['Zahrádka', 'svépomocí'],
    kroky: '10 kroků',
    strany: '6 stran',
  },
  en: {
    nadpis: 'Build your own',
    nadpisKurziva: 'herb garden.',
    perex:
      'We packed everything we learned in Hanspaulka into one guide. From talking to the city to the first harvest.',
    body: [
      'Shopping list for one planter',
      'Which herbs to plant together and how far apart',
      'What we would do differently today',
    ],
    tlacitko: 'Download the guide',
    poznamka: 'PDF, 6 pages, free, in Czech',
    sacek: ['Your own', 'garden'],
    kroky: '10 steps',
    strany: '6 pages',
  },
};

export default function NavodSekce({ lang = 'cs' }) {
  const t = TEXTY[lang] ?? TEXTY.cs;

  return (
    <section id="navod" className={styles.sekce}>
      <div className={styles.obsah}>
        <div className={styles.text}>
          <h2 className={styles.nadpis}>
            {t.nadpis}
            <span className={styles.kurziva}>{t.nadpisKurziva}</span>
          </h2>
          <p className={styles.perex}>{t.perex}</p>
          <ul className={styles.seznam}>
            {t.body.map((bod) => (
              <li key={bod}>{bod}</li>
            ))}
          </ul>
          <div className={styles.akce}>
            <a className={styles.tlacitko} href={PDF} download>
              {t.tlacitko} <span aria-hidden="true">↓</span>
            </a>
            <span className={styles.poznamka}>{t.poznamka}</span>
          </div>
        </div>

        {/* Ilustrace: stránky návodu vykukují ze sáčku */}
        <div className={styles.ilustrace} aria-hidden="true">
          <Image className={`${styles.strana} ${styles.leva}`} src="/zahradka/navod-bylinky.webp" alt="" width={560} height={792} sizes="240px" />
          <Image className={`${styles.strana} ${styles.prava}`} src="/zahradka/navod-truhlik.webp" alt="" width={560} height={792} sizes="240px" />
          <Image className={`${styles.strana} ${styles.titulka}`} src="/zahradka/navod-titulka.webp" alt="" width={560} height={792} sizes="250px" />

          <div className={styles.sacek}>
            <div className={styles.svar} />
            <div className={styles.sacekNadpis}>
              {t.sacek[0]}
              <br />
              {t.sacek[1]}
            </div>
            <Truhlik />
            <div className={styles.sacekPata}>
              <span>{t.kroky}</span>
              <span>{t.strany}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Truhlik() {
  return (
    <svg className={styles.kresba} viewBox="0 0 320 250" focusable="false">
      <circle cx="160" cy="190" r="132" fill="#f2b63a" />
      <path d="M112 128V46M160 136V28M208 128V50" stroke="#1a3d3a" strokeWidth="5" strokeLinecap="round" />
      <g fill="#4a9b4e">
        <path d="M112 104q-30-4-34-30q30 2 34 30z" />
        <path d="M112 88q28-4 30-30q-28 4-30 30z" />
        <path d="M208 106q30-4 34-30q-30 2-34 30z" />
        <path d="M208 90q-26-4-28-28q26 2 28 28z" />
      </g>
      <g fill="#f7f2e8">
        <ellipse cx="160" cy="30" rx="9" ry="13" />
        <ellipse cx="148" cy="46" rx="8" ry="12" />
        <ellipse cx="172" cy="46" rx="8" ry="12" />
        <ellipse cx="149" cy="66" rx="8" ry="12" />
        <ellipse cx="171" cy="66" rx="8" ry="12" />
      </g>
      <path d="M160 104l120 46-120 46-120-46z" fill="#c96d2e" />
      <path d="M160 118l88 33-88 33-88-33z" fill="#3d2a1c" />
      <path d="M112 146v-24M160 152v-26M208 146v-24" stroke="#1a3d3a" strokeWidth="5" strokeLinecap="round" />
      <path d="M40 150l120 46v54L40 204z" fill="#a9531a" />
      <path d="M280 150l-120 46v54l120-46z" fill="#7a421a" />
      <path d="M40 168l120 46 120-46M40 186l120 46 120-46" stroke="#4e2c14" strokeWidth="3" fill="none" />
    </svg>
  );
}
