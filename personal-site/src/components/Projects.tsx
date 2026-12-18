import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import bloomit from '../assets/bloomit.mp4'
import tree from '../assets/bloomit.webp'
import chip8 from '../assets/chip8.webp'
import ibm from '../assets/ibm.mp4'
import spaceInvaders from '../assets/spaceinvaders.mp4'
import TranslatedParagraph from './TranslatedParagraph'

const projects = [
  {
    id: 'bloomit',
    href: 'https://github.com/NicholasSobolev/bloomit',
    tags: ['TypeScript', 'Flask', 'p5.js'],
    poster: tree,
    clips: [bloomit],
  },
  {
    id: 'chip8',
    href: 'https://github.com/NicholasSobolev/chip8-emulator',
    tags: ['C++', 'CMake'],
    poster: chip8,
    clips: [`${spaceInvaders}#t=4`, `${ibm}#t=4`],
  },
] as const

type Project = (typeof projects)[number]

function Preview({ poster, clips, title }: Pick<Project, 'poster' | 'clips'> & { title: string }) {
  const [index, setIndex] = useState(0)

  return (
    <video
      src={clips[index]}
      poster={poster}
      aria-label={title}
      autoPlay
      muted
      playsInline
      controls
      loop={clips.length === 1}
      onEnded={() => setIndex((index + 1) % clips.length)}
    />
  )
}

function Projects() {
  const { t } = useTranslation()

  return (
    <section id="projects">
      <h2>{t('projects')}</h2>
      <ul className="projects">
        {projects.map(({ id, href, tags, clips, poster }) => (
          <li key={id}>
            <div>
              <h3>
                <a className="link" href={href} target="_blank" rel="noreferrer">
                  {t(`${id}Title`)}
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <path d="M3 13 13 3M3 3h10v10" />
                  </svg>
                </a>
              </h3>
              <TranslatedParagraph textKey={`${id}Description`} />
              <p className="tech">{tags.join(' · ')}</p>
            </div>
            <Preview title={t(`${id}Title`)} poster={poster} clips={clips} />
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Projects
