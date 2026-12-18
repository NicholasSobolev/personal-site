import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import mccormick from '../assets/mccormick.svg'
import orgModeThumbnail from '../assets/org-mode.jpg'
import Link from '../components/Link'
import Projects from '../components/Projects'
import TranslatedParagraph from '../components/TranslatedParagraph'
import { formatDate, posts } from '../posts'

// Only the obfuscated form appears in the page and the bundle, to deter scrapers.
const EMAIL = 'nicholassobolev [at] proton [dot] me'
const getEmailAddress = () => EMAIL.replace(' [at] ', '@').replace(' [dot] ', '.')

// The résumé link appears once src/assets/resume.pdf exists.
const [resumeUrl] = Object.values(
  import.meta.glob<string>('../assets/resume.pdf', { query: '?url', import: 'default', eager: true }),
)

const channel = 'https://www.youtube.com/@NicholasSobolev'
const orgModeVideo = 'https://www.youtube.com/watch?v=7A2GHGY0tGg'

const sampleTitles = [
  'Drawing Sprites on the CHIP-8',
  'Growing a Fractal Tree from Git Commits',
  'Taking Notes with Org-roam',
]

const links = [
  { label: 'GitHub', href: 'https://github.com/NicholasSobolev' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nicholassobolev/' },
]

function CopyEmail() {
  const { t } = useTranslation()
  const [copied, setCopied] = useState(false)
  const resetTimer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(resetTimer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(getEmailAddress())
      window.clearTimeout(resetTimer.current)
      setCopied(true)
      resetTimer.current = window.setTimeout(() => setCopied(false), 1600)
    } catch {
      window.location.href = `mailto:${getEmailAddress()}`
    }
  }

  return (
    <button className="link" type="button" title={t('copyEmail')} onClick={copy}>
      <span role="status">{copied ? t('copied') : EMAIL}</span>
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true">
        {copied ? (
          <path d="m2 8 4 4 8-9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <>
            <rect x="5.5" y="5.5" width="9" height="9" rx="1.5" />
            <path d="M3.5 10.5H3A1.5 1.5 0 0 1 1.5 9V3A1.5 1.5 0 0 1 3 1.5h6A1.5 1.5 0 0 1 10.5 3v.5" />
          </>
        )}
      </svg>
    </button>
  )
}

// `section` is the id of the section to open at, for /projects and /writing.
function Home({ section }: { section: string }) {
  const { t, i18n } = useTranslation()

  useEffect(() => {
    if (section) {
      document.getElementById(section)?.scrollIntoView()
    }
  }, [section])

  return (
    <>
      <section className="intro">
        <h1>Nicholas Sobolev</h1>
        <p className="subtitle muted">
          {t('degree')} @{' '}
          <a className="link" href="https://www.wlu.ca/" target="_blank" rel="noreferrer">
            WLU
          </a>
        </p>
        <TranslatedParagraph textKey="bio" />
      </section>

      <div className="overview">
        <section id="writing">
          <h2>{t('writing')}</h2>
          <ul className="posts">
            {posts.length === 0 && sampleTitles.map((title) => (
              <li key={title} lang="en">{title}</li>
            ))}
            {posts.map(({ slug, title, date }) => (
              <li key={slug}>
                <Link className="link" href={`/writing/${slug}`}>
                  {title}
                </Link>
                <time className="muted" dateTime={date}>
                  {formatDate(date, i18n.language)}
                </time>
              </li>
            ))}
          </ul>
        </section>

        <section id="experience">
          <h2>{t('experience')}</h2>
          <div className="job">
            <span className="company-logo">
              <img src={mccormick} alt="" />
            </span>
            <div>
              <h3>{t('salesAnalyst')}</h3>
              <a className="link" href="https://www.mccormickcorporation.com/" target="_blank" rel="noreferrer">
                McCormick
              </a>
            </div>
          </div>
        </section>
      </div>

      <Projects />

      <section id="youtube">
        <h2>YouTube</h2>
        <TranslatedParagraph textKey="youtubeIntro" />
        <div className="featured-video">
          <div>
            <h3 id="video-title" lang="en">
              <a className="link" href={orgModeVideo} target="_blank" rel="noreferrer">
                i switched to emacs for notetaking (and i'm never going back)
              </a>
            </h3>
            <TranslatedParagraph textKey="orgModeDescription" />
            <p className="tech">
              <a className="link" href={channel} target="_blank" rel="noreferrer">
                @NicholasSobolev
              </a>
            </p>
          </div>
          <a
            className="preview"
            href={orgModeVideo}
            aria-labelledby="video-title"
            target="_blank"
            rel="noreferrer"
          >
            <img src={orgModeThumbnail} alt="" loading="lazy" />
          </a>
        </div>
      </section>

      <section id="contact">
        <h2>{t('contact')}</h2>
        <ul className="contact">
          {links.map(({ label, href }) => (
            <li key={label}>
              <a className="link" href={href} target="_blank" rel="noreferrer">
                {label}
              </a>
            </li>
          ))}
          <li className="email">
            <CopyEmail />
          </li>
        </ul>
        {resumeUrl && (
          <p className="resume">
            <a className="link" href={resumeUrl} target="_blank" rel="noreferrer">
              {t('resume')}
            </a>
          </p>
        )}
      </section>
    </>
  )
}

export default Home
