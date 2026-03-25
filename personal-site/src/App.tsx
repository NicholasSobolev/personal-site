import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import './App.css'
import almondBlossoms from './assets/almond-blossoms.jpg'
import abstractPhoto from './assets/abstract.png'
import abstractBlogPhoto from './assets/abstract-blog.jpg'
import bitcoinQr from './assets/bitcoin-qr.jpeg'
import bitcoinLogo from './assets/bitcoin-logo.svg'
import emailLogo from './assets/email-svgrepo-com.svg'
import codeLogo from './assets/application-code-svgrepo-com.svg'
import xLogo from './assets/x.svg'
import linkedinLogo from './assets/linkedin-161-svgrepo-com.svg'
import youtubeLogo from './assets/youtube-168-svgrepo-com.svg'
import arrowRightDown from './assets/arrow-right-down-svgrepo-com.svg'
import arrowRightUp from './assets/arrow-right-up-svgrepo-com.svg'
import bloomitPreview from './assets/bloomit.mkv'
import ibmPreview from './assets/ibm.mp4'
import spaceInvadersPreview from './assets/spaceinvaders.mp4'
import BlogCard from './components/BlogCard'

type AppLanguage = 'en' | 'zh' | 'ru'
const BLOG_PATH = '/blog'
const BLOG_POST_PATH = '/blog/building-tiny-workflow-agents-with-typescript'
const HOME_PATH = '/'
const PROJECTS_PATH = '/projects'
const LANGUAGE_STORAGE_KEY = 'site-language'

const getSectionIndexForPath = (path: string): number => {
  if (path === BLOG_POST_PATH || path.startsWith(BLOG_PATH)) {
    return 0
  }

  if (path === PROJECTS_PATH) {
    return 2
  }

  return 1
}

const getPathForSectionIndex = (index: number, activePost: boolean): string => {
  if (index <= 0) {
    return activePost ? BLOG_POST_PATH : BLOG_PATH
  }

  if (index >= 2) {
    return PROJECTS_PATH
  }

  return HOME_PATH
}

const getActiveLanguage = (value: string): AppLanguage => {
  if (value.startsWith('zh')) {
    return 'zh'
  }

  if (value.startsWith('ru')) {
    return 'ru'
  }

  return 'en'
}

function App() {
  const [showCopiedToast, setShowCopiedToast] = useState(false)
  const [isRevealingPost, setIsRevealingPost] = useState(false)
  const [activePost, setActivePost] = useState(() => window.location.pathname === BLOG_POST_PATH)
  const [projectPreviewFrame, setProjectPreviewFrame] = useState(0)
  const pageStackRef = useRef<HTMLElement | null>(null)
  const revealTimeoutRef = useRef<number | null>(null)
  const toastTimeoutRef = useRef<number | null>(null)
  const { t, i18n } = useTranslation()
  const activeLanguage = getActiveLanguage(i18n.resolvedLanguage ?? i18n.language)

  useEffect(() => {
    const storedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY)
    if (storedLanguage === 'en' || storedLanguage === 'zh' || storedLanguage === 'ru') {
      void i18n.changeLanguage(storedLanguage)
    }
  }, [i18n])

  useLayoutEffect(() => {
    const stack = pageStackRef.current
    if (!stack) {
      return
    }

    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }

    window.scrollTo(0, 0)

    const scrollToCurrentPath = (behavior: ScrollBehavior) => {
      const sectionIndex = getSectionIndexForPath(window.location.pathname)
      const top = sectionIndex * window.innerHeight
      stack.scrollTo({ top, behavior })
    }

    const previousInlineScrollBehavior = stack.style.scrollBehavior
    stack.style.scrollBehavior = 'auto'
    scrollToCurrentPath('auto')
    stack.style.scrollBehavior = previousInlineScrollBehavior

    const handlePopState = () => {
      setActivePost(window.location.pathname === BLOG_POST_PATH)
      scrollToCurrentPath('smooth')
    }

    let ticking = false

    const syncPathToScroll = () => {
      ticking = false
      const sectionIndex = Math.round(stack.scrollTop / window.innerHeight)
      const targetPath = getPathForSectionIndex(sectionIndex, activePost)

      if (window.location.pathname !== targetPath) {
        window.history.replaceState(null, '', targetPath)
      }
    }

    const handleScroll = () => {
      if (ticking) {
        return
      }

      ticking = true
      window.requestAnimationFrame(syncPathToScroll)
    }

    window.addEventListener('popstate', handlePopState)
    stack.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('popstate', handlePopState)
      stack.removeEventListener('scroll', handleScroll)
    }
  }, [activePost])

  useEffect(() => {
    return () => {
      if (revealTimeoutRef.current) {
        window.clearTimeout(revealTimeoutRef.current)
      }

      if (toastTimeoutRef.current) {
        window.clearTimeout(toastTimeoutRef.current)
      }
    }
  }, [])

  const setAppLanguage = (language: AppLanguage) => {
    void i18n.changeLanguage(language)
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
  }

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText('me@nicholassobolev.com')
    setShowCopiedToast(true)

    if (toastTimeoutRef.current) {
      window.clearTimeout(toastTimeoutRef.current)
    }

    toastTimeoutRef.current = window.setTimeout(() => {
      setShowCopiedToast(false)
    }, 1600)
  }

  const scrollToBlog = () => {
    if (activePost) {
      setActivePost(false)
    }

    if (window.location.pathname !== BLOG_PATH) {
      window.history.pushState(null, '', BLOG_PATH)
    }

    pageStackRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scrollToHome = () => {
    if (activePost) {
      setActivePost(false)
    }

    if (window.location.pathname !== HOME_PATH) {
      window.history.pushState(null, '', HOME_PATH)
    }

    pageStackRef.current?.scrollTo({ top: window.innerHeight, behavior: 'smooth' })
  }

  const scrollToProjects = () => {
    if (activePost) {
      setActivePost(false)
    }

    if (window.location.pathname !== PROJECTS_PATH) {
      window.history.pushState(null, '', PROJECTS_PATH)
    }

    pageStackRef.current?.scrollTo({ top: window.innerHeight * 2, behavior: 'smooth' })
  }

  const openBlogPost = () => {
    if (revealTimeoutRef.current) {
      window.clearTimeout(revealTimeoutRef.current)
    }

    setIsRevealingPost(true)

    revealTimeoutRef.current = window.setTimeout(() => {
      setActivePost(true)
      setIsRevealingPost(false)

      if (window.location.pathname !== BLOG_POST_PATH) {
        window.history.pushState(null, '', BLOG_POST_PATH)
      }
    }, 680)
  }

  const closeBlogPost = () => {
    setActivePost(false)

    if (window.location.pathname !== BLOG_PATH) {
      window.history.pushState(null, '', BLOG_PATH)
    }
  }

  const renderLanguageSwitcher = () => (
    <div className="language-switcher instrument-serif-regular" aria-label="Language selector">
      <button
        type="button"
        className={`language-option${activeLanguage === 'en' ? ' active' : ''}`}
        onClick={() => setAppLanguage('en')}
      >
        EN
      </button>
      <span className="language-divider">|</span>
      <button
        type="button"
        className={`language-option${activeLanguage === 'zh' ? ' active' : ''}`}
        onClick={() => setAppLanguage('zh')}
      >
        中文
      </button>
      <span className="language-divider">|</span>
      <button
        type="button"
        className={`language-option${activeLanguage === 'ru' ? ' active' : ''}`}
        onClick={() => setAppLanguage('ru')}
      >
        RU
      </button>
    </div>
  )

  const featuredProjects = [
    {
      title: t('projectOneTitle'),
      description: t('projectOneDescription'),
      tags: ['TypeScript', 'Flask', 'p5.js'],
      previewVideoSources: [bloomitPreview],
      previewStartOffsetSeconds: 25,
      links: [
        { label: t('projectsLinkGithub'), href: 'https://github.com/NicholasSobolev' },
      ],
    },
    {
      title: t('projectChip8Title'),
      description: t('projectChip8Description'),
      tags: ['C++', 'CMake'],
      previewVideoSources: [ibmPreview, spaceInvadersPreview],
      previewStartOffsetSeconds: 4,
      links: [
        { label: t('projectsLinkGithub'), href: 'https://github.com/NicholasSobolev' },
      ],
    },
  ]

  return (
    <main className="page-stack" ref={pageStackRef}>
      <section
        className={`full-screen-image-wrap page-screen blog-page${isRevealingPost ? ' is-revealing' : ''}${activePost ? ' is-reading' : ''}`}
        aria-label="Blog page"
      >
        <img
          className="full-screen-image blog-upside-down-image"
          src={almondBlossoms}
          alt="Almond Blossoms"
        />
        {!activePost && !isRevealingPost && renderLanguageSwitcher()}
        {!activePost && !isRevealingPost && (
          <section className="left-panel">
            <h1 className="nameplate instrument-serif-regular">{t('blog')}</h1>
            <p className="bioplate blog-intro instrument-serif-regular">{t('blogIntro')}</p>
            <BlogCard
              title={t('blogPostTitle')}
              date={t('blogPostDate')}
              excerpt=""
              href={BLOG_POST_PATH}
              onTitleClick={openBlogPost}
            />
          </section>
        )}
        {!activePost && !isRevealingPost && (
          <section className="blog-abstract-panel" aria-label="Blog abstract photo">
            <img className="blog-abstract-image" src={abstractBlogPhoto} alt="Abstract artwork" />
          </section>
        )}
        {!activePost && !isRevealingPost && (
          <button
            className="projects-footer-link instrument-serif-regular page-nav-button"
            type="button"
            onClick={scrollToHome}
          >
            <span>{t('home')}</span>
            <img className="projects-footer-arrow" src={arrowRightDown} alt="Projects arrow" />
          </button>
        )}
        {activePost && (
          <>
            <header className="blog-post-topbar instrument-serif-regular" aria-label="Blog navigation">
              <span className="blog-post-site-title">Nicholas Sobolev</span>
              <nav className="blog-post-nav" aria-label="Post links">
                <button
                  className="blog-post-nav-link page-nav-button"
                  type="button"
                  onClick={scrollToHome}
                >
                  {t('home')}
                </button>
                <button
                  className="blog-post-nav-link page-nav-button"
                  type="button"
                  onClick={closeBlogPost}
                >
                  {t('blog')}
                </button>
                <a
                  className="blog-post-nav-link"
                  href="https://github.com/NicholasSobolev"
                  target="_blank"
                  rel="noreferrer"
                >
                  {t('github')}
                </a>
                <button className="blog-post-nav-link page-nav-button" type="button" onClick={scrollToHome}>
                  {t('contact')}
                </button>
              </nav>
            </header>
            <article className="blog-post-document instrument-serif-regular" aria-label="Blog post">
              <button className="blog-post-back page-nav-button" type="button" onClick={closeBlogPost}>
                {'←'} {t('blogBack')}
              </button>
              <h1 className="blog-post-title">{t('blogPostTitle')}</h1>
              <p className="blog-post-date">{t('blogPostDate')}</p>
            </article>
          </>
        )}
      </section>

      <section className="full-screen-image-wrap page-screen home-page" aria-label="Home page">
        <img
          className="full-screen-image"
          src={almondBlossoms}
          alt="Almond Blossoms"
        />
        <button
          className="blog-header-link instrument-serif-regular page-nav-button"
          type="button"
          onClick={scrollToBlog}
        >
          <span>{t('blog')}</span>
          <img className="blog-header-arrow" src={arrowRightUp} alt="Blog arrow" />
        </button>
        {renderLanguageSwitcher()}
        <section className="left-panel">
          <h1 className="nameplate instrument-serif-regular">Nicholas Sobolev</h1>
          <p className="bioplate instrument-serif-regular">{t('bio')}</p>
          <a
            className="contact-row"
            href="https://github.com/NicholasSobolev"
            target="_blank"
            rel="noreferrer"
          >
            <img className="contact-logo" src={codeLogo} alt="Code icon" />
            <span className="emailplate instrument-serif-regular">@NicholasSobolev</span>
          </a>
          <button className="email-row" type="button" onClick={handleCopyEmail}>
            <img className="email-logo" src={emailLogo} alt="Email icon" />
            <p className="emailplate instrument-serif-regular">
              me [at] nicholassobolev (dot) com
            </p>
          </button>
          <div className="btc-row">
            <div className="btc-square" aria-label="Bitcoin QR code">
              <img className="btc-square-image" src={bitcoinQr} alt="Bitcoin QR" />
            </div>
            <img className="bitcoin-logo" src={bitcoinLogo} alt="Bitcoin logo" />
          </div>
        </section>
        <section className="abstract-panel" aria-label="Abstract photo">
          <img className="abstract-image" src={abstractPhoto} alt="Abstract artwork" />
        </section>
        <button
          className="projects-footer-link instrument-serif-regular page-nav-button"
          type="button"
          onClick={scrollToProjects}
        >
          <span>{t('projects')}</span>
          <img className="projects-footer-arrow" src={arrowRightDown} alt="Projects arrow" />
        </button>
        <div className="social-corner" aria-label="Social links">
          <img className="social-corner-logo" src={xLogo} alt="X logo" />
          <a
            href="https://www.linkedin.com/in/nicholassobolev/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <img className="social-corner-logo" src={linkedinLogo} alt="LinkedIn logo" />
          </a>
          <a
            href="https://www.youtube.com/@NicholasSobolev"
            target="_blank"
            rel="noreferrer"
            aria-label="YouTube"
          >
            <img
              className="social-corner-logo social-corner-logo-youtube"
              src={youtubeLogo}
              alt="YouTube logo"
            />
          </a>
        </div>
      </section>

      <section className="projects-page page-screen" aria-label="Projects page">
        <div className="full-screen-image-wrap projects-hero">
          <img className="full-screen-image" src={almondBlossoms} alt="Almond Blossoms" />
          <button
            className="blog-header-link instrument-serif-regular page-nav-button"
            type="button"
            onClick={scrollToHome}
          >
            <span>{t('home')}</span>
            <img className="blog-header-arrow" src={arrowRightUp} alt="Home arrow" />
          </button>
          {renderLanguageSwitcher()}
          <section className="left-panel projects-left-panel">
            <div className="projects-copy">
              <h1 className="nameplate instrument-serif-regular">{t('projects')}</h1>
              <p className="bioplate projects-intro instrument-serif-regular">{t('projectsIntro')}</p>
            </div>

            <div className="projects-cards-wrap" aria-label="Selected work">
              <div className="projects-grid">
                {featuredProjects.map((project) => (
                  <article className="project-card instrument-serif-regular" key={project.title}>
                    <div className="project-card-media" aria-hidden="true">
                      {project.previewVideoSources.length > 0 ? (
                        (() => {
                          const sourceIndex = projectPreviewFrame % project.previewVideoSources.length
                          const activeSource = project.previewVideoSources[sourceIndex]
                          const src = project.previewStartOffsetSeconds
                            ? `${activeSource}#t=${project.previewStartOffsetSeconds}`
                            : activeSource

                          return (
                        <video
                          className="project-card-video"
                          key={`${project.title}-${sourceIndex}`}
                          src={src}
                          autoPlay
                          loop={project.previewVideoSources.length === 1}
                          muted
                          playsInline
                          preload="metadata"
                          onEnded={
                            project.previewVideoSources.length > 1
                              ? () => {
                                setProjectPreviewFrame((currentFrame) => currentFrame + 1)
                              }
                              : undefined
                          }
                        />
                          )
                        })()
                      ) : (
                        <span className="project-card-media-label">{t('projectsImagePlaceholder')}</span>
                      )}
                    </div>

                    <div className="project-card-content">
                      <h3 className="project-card-title">{project.title}</h3>
                      <p className="project-card-description">{project.description}</p>

                      <div className="project-card-tags" aria-label={t('projectsTechLabel')}>
                        {project.tags.map((tag) => (
                          <span className="project-card-tag" key={`${project.title}-${tag}`}>
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="project-card-links">
                        {project.links.map((link) => {
                          const external = link.href.startsWith('http')

                          return (
                            <a
                              className="project-card-link"
                              key={`${project.title}-${link.label}`}
                              href={link.href}
                              {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                            >
                              {link.label}
                            </a>
                          )
                        })}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </div>
      </section>

      <div className={`copy-toast${showCopiedToast ? ' show' : ''}`}>
        {t('copied')}
      </div>
    </main>
  )
}

export default App
