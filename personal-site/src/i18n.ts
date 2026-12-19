import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const LANGUAGE_STORAGE_KEY = 'site-language'

export const languages = [
  { code: 'en', label: 'EN' },
  { code: 'zh', label: '中文' },
  { code: 'ru', label: 'RU' },
]

const resources = {
  en: {
    translation: {
      projects: 'Projects',
      writing: 'Writings',
      experience: 'Experience',
      salesAnalyst: 'Data Analyst, Sales',
      resume: 'Looking for my résumé?',
      youtubeIntro: 'I occasionally post videos about tech, productivity tools, and how I study.',
      orgModeDescription: 'How I use Org mode and Org-roam to take and connect notes in Emacs.',
      darkMode: 'Dark mode',
      lightMode: 'Light mode',
      contact: 'Contact',
      language: 'Language',
      lastUpdated: 'Last updated',
      painting: 'Almond Blossom, Vincent van Gogh',
      degree: 'Computer Science Undergraduate',
      bio: 'I build software, from web applications to real-time graphics and low-level systems.',
      copyEmail: 'Copy email address',
      copied: 'Copied!',
      notFound: 'This page doesn’t exist.',
      bloomitTitle: 'Bloomit',
      bloomitDescription: 'A visualization of your GitHub commit history as a growing fractal tree.',
      chip8Title: 'CHIP-8 Emulator',
      chip8Description: 'A C++ emulator that runs classic CHIP-8 games on a 64 × 32 pixel display.',
    },
  },
  zh: {
    translation: {
      projects: '项目',
      writing: '文章',
      experience: '工作经历',
      salesAnalyst: '销售数据分析师',
      resume: '想看看我的简历吗？',
      youtubeIntro: '我偶尔会在 YouTube 上分享科技、效率工具和自己的学习方法。',
      orgModeDescription: '我如何在 Emacs 中用 Org mode 和 Org-roam 记笔记，并把笔记串联起来。',
      darkMode: '深色模式',
      lightMode: '浅色模式',
      contact: '联系方式',
      language: '语言',
      lastUpdated: '最近更新',
      painting: '《盛开的杏花》，文森特·梵高',
      degree: '计算机科学本科生',
      bio: '我开发各类软件，从 Web 应用到实时图形和底层系统。',
      copyEmail: '复制邮箱地址',
      copied: '已复制！',
      notFound: '页面不存在。',
      bloomitTitle: 'Bloomit',
      bloomitDescription: '将你的 GitHub 提交历史变成一棵不断生长的分形树。',
      chip8Title: 'CHIP-8 模拟器',
      chip8Description: '用 C++ 编写的模拟器，在 64 × 32 像素的屏幕上运行经典 CHIP-8 游戏。',
    },
  },
  ru: {
    translation: {
      projects: 'Проекты',
      writing: 'Статьи',
      experience: 'Опыт работы',
      salesAnalyst: 'Аналитик данных по продажам',
      resume: 'Ищете моё резюме?',
      youtubeIntro:
        'Иногда снимаю видео о технологиях, приложениях для продуктивности и учёбе.',
      orgModeDescription: 'Как я веду и связываю заметки в Emacs с помощью Org mode и Org-roam.',
      darkMode: 'Тёмная тема',
      lightMode: 'Светлая тема',
      contact: 'Контакты',
      language: 'Язык',
      lastUpdated: 'Обновлено',
      painting: '«Цветущие ветки миндаля», Винсент Ван Гог',
      degree: 'Студент-информатик',
      bio: 'Пишу софт: от веба до графики в реальном времени и низкоуровневых систем.',
      copyEmail: 'Скопировать адрес почты',
      copied: 'Скопировано!',
      notFound: 'Такой страницы нет.',
      bloomitTitle: 'Bloomit',
      bloomitDescription: 'Фрактальное дерево, которое растёт с каждым коммитом на GitHub.',
      chip8Title: 'Эмулятор CHIP-8',
      chip8Description: 'Эмулятор на C++ для классических игр CHIP-8 с экраном 64 × 32 пикселя.',
    },
  },
}

export type TranslationKey = keyof typeof resources.en.translation

const readStoredLanguage = () => {
  try {
    return window.localStorage.getItem(LANGUAGE_STORAGE_KEY)
  } catch {
    return null
  }
}

// First visit: use the browser's preferred language when we have it.
const detectLanguage = () =>
  navigator.languages
    .map((language) => language.split('-')[0])
    .find((language) => languages.some(({ code }) => code === language))

i18n.on('languageChanged', (language) => {
  document.documentElement.lang = language
})

void i18n.use(initReactI18next).init({
  resources,
  lng: readStoredLanguage() ?? detectLanguage() ?? 'en',
  supportedLngs: languages.map(({ code }) => code),
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
})

export const setLanguage = (language: string) => {
  void i18n.changeLanguage(language)
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
  } catch {
    // Storage can be blocked; the choice then lasts for this visit only.
  }
}

export default i18n
