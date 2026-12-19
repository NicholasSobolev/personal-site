import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Link from './components/Link'
import { languages, setLanguage } from './i18n'
import BlogPost from './pages/BlogPost'
import Home from './pages/Home'
import { formatDate, posts } from './posts'
import { usePath } from './router'

// Set at build time in vite.config.ts.
declare const __LAST_UPDATED__: string

const SITE_NAME = 'Nicholas Sobolev'

const HOME_PATHS = ['/', '/projects', '/writing']

function ThemeToggle() {
  const { t } = useTranslation()
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')

  function toggle() {
    const theme = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    setDark(!dark)
    try {
      localStorage.setItem('site-theme', theme)
    } catch {
      // Keep the selection for this visit if storage is blocked.
    }
  }

  return (
    <button className="theme-toggle" type="button" onClick={toggle}>
      {dark ? t('lightMode') : t('darkMode')}
    </button>
  )
}

function App() {
  const path = usePath()
  const { t, i18n } = useTranslation()
  const isHome = HOME_PATHS.includes(path)
  const post = posts.find(({ slug }) => path === `/writing/${slug}`)
  const title = isHome ? null : (post?.title ?? t('notFound'))

  useEffect(() => {
    document.title = title ? `${title} | ${SITE_NAME}` : SITE_NAME
  }, [title])

  return (
    <div className="page">
      <figure className="painting">
        <figcaption>{t('painting')}</figcaption>
      </figure>

      <ThemeToggle />

      {!isHome && (
        <header>
          <Link className="link" href="/">
            {SITE_NAME}
          </Link>
        </header>
      )}

      <main>
        {isHome && <Home section={path.slice(1)} />}
        {post && <BlogPost post={post} />}
        {!isHome && !post && <h1>{t('notFound')}</h1>}
      </main>

      <footer>
        {__LAST_UPDATED__ && (
          <p>
            {t('lastUpdated')}:{' '}
            <time dateTime={__LAST_UPDATED__}>{formatDate(__LAST_UPDATED__, i18n.language)}</time>
          </p>
        )}
        <ul className="languages" aria-label={t('language')}>
          {languages.map(({ code, label }) => (
            <li key={code}>
              <button
                type="button"
                lang={code}
                aria-pressed={i18n.language === code}
                onClick={() => setLanguage(code)}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      </footer>
    </div>
  )
}

export default App
