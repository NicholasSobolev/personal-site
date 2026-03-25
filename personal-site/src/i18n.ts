import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  en: {
    translation: {
      blog: 'Blog',
      home: 'Home',
      projects: 'Projects',
      github: 'GitHub',
      contact: 'Contact',
      bio: "I'm a computer science student exploring AI and Web3, building tools to automate and improve workflows. Occasionally sharing ideas on YouTube.",
      copied: 'Copied to clipboard!',
      blogIntro:
        'A deep dive into my thinking, projects, and ideas-exploring the world through a first-principles lens.',
      blogPostTitle: 'Building Tiny Workflow Agents with TypeScript',
      blogPostDate: 'Mar 12, 2026',
      blogPostExcerpt:
        'A practical breakdown of lightweight agent architecture, local tooling, and how I keep prompts maintainable.',
      blogPostBodyOne:
        'I keep each agent narrowly scoped, with explicit tool boundaries and predictable input/output contracts. The result is faster iteration and fewer surprising failures in production-like workflows.',
      blogPostBodyTwo:
        'The biggest win comes from reducing prompt surface area and moving reusable behavior into typed utilities that can be shared across tasks.',
      blogBack: 'Back to blog',
      blogSectionOne: 'Why tiny beats general',
      blogSectionTwo: 'Prompt maintenance in practice',
      blogPostBodyThree:
        'General-purpose assistants are useful, but narrow agents are easier to reason about, cheaper to run, and much simpler to evaluate over time.',
      blogPostBodyFour:
        'When every tool has one clear responsibility, tracing errors becomes mechanical instead of investigative.',
      blogPostQuote:
        'A small agent with sharp boundaries usually outperforms a large agent with vague intent.',
      blogPostBodyFive:
        'I treat prompts like source code: small diffs, explicit assumptions, and tests that catch regressions early.',
      projectsIntro: 'A collection of everything',
      projectsSelectedWork: 'Selected Work',
      projectsImagePlaceholder: 'Preview pending',
      projectsTechLabel: 'Technologies used',
      projectsLinkView: 'View Project',
      projectsLinkGithub: 'GitHub',
      projectsLinkWriteup: 'Writeup',
      projectOneTitle: 'Bloomit',
      projectOneDescription:
        'Transforms GitHub activity into a growing fractal tree. Inspired by the popular app Forest, it uses p5.js to render commits as branching growth, turning development activity into a living visual record of consistency and progress.',
      projectChip8Title: 'Chip-8 Emulator',
      projectChip8Description:
        'Runs classic CHIP‑8 games by emulating the original virtual machine. It interprets CHIP‑8 instructions (CPU), manages memory/registers and timers, and provides the simple display + keypad input needed to play ROMs.',
      projectTwoTitle: 'Editorial Portfolio Surface',
      projectTwoDescription:
        'A typography-first React surface for presenting writing and experiments with calm motion and flexible content slots.',
      projectThreeTitle: 'Research-to-Task Pipeline',
      projectThreeDescription:
        'An automation path that turns messy notes into structured tasks, then ships them through small reviewable steps.',
      projectFourTitle: 'Onchain Workflow Snapshotter',
      projectFourDescription:
        'A lightweight data layer that tracks wallet and protocol events, then exposes digestible daily snapshots.',
    },
  },
  zh: {
    translation: {
      blog: '博客',
      home: '首页',
      projects: '项目',
      github: 'GitHub',
      contact: '联系',
      bio: '我是一名计算机科学学生，正在探索 AI 和 Web3，构建自动化并优化工作流程的工具，也会偶尔在 YouTube 分享想法。',
      copied: '已复制到剪贴板！',
      blogIntro: '这里会记录我关于 AI、Web3 和正在构建系统的思考，以及更长的实验与文章。',
      blogPostTitle: '欢迎',
      blogPostDate: '2026年3月12日',
      blogPostExcerpt: '从本地工具链到提示词维护，分享一套实用、可扩展的轻量 Agent 架构思路。',
      blogPostBodyOne:
        '我会把每个 Agent 的职责拆分得很清晰，并用明确的输入输出约束工具调用，这样上线后更稳定、排错也更直接。',
      blogPostBodyTwo: '最大的收益来自缩小提示词范围，并将可复用逻辑沉淀到有类型约束的工具函数中。',
      blogBack: '返回博客',
      blogSectionOne: '为什么“小而专”更好',
      blogSectionTwo: '如何维护提示词',
      blogPostBodyThree:
        '通用助手很强，但在工程中，职责单一的 Agent 更容易评估、更省成本，也更容易长期维护。',
      blogPostBodyFour: '当每个工具只做一件事时，错误定位会从“猜测”变成可重复的流程。',
      blogPostQuote: '边界清晰的小 Agent，通常比目标模糊的大 Agent 更可靠。',
      blogPostBodyFive: '我把提示词当成代码来管理：小步提交、显式假设、配套回归检查。',
      projectsIntro: '这里会整理我在 AI 工作流、自动化和产品实验上的项目与实践。',
      projectsSelectedWork: '精选作品',
      projectsImagePlaceholder: '预览待更新',
      projectsTechLabel: '所用技术',
      projectsLinkView: '查看项目',
      projectsLinkGithub: 'GitHub',
      projectsLinkWriteup: '文章说明',
      projectOneTitle: 'Bloomit',
      projectOneDescription:
        '一个激励型可视化工具，可将 GitHub 提交历史转化为不断生长的分形树。灵感来自 Forest 的专注理念，使用 p5.js 将提交渲染为分支生长，把开发活动变成关于持续性与进步的动态可视记录。',
      projectChip8Title: 'Chip-8 模拟器',
      projectChip8Description:
        '通过模拟原始虚拟机来运行经典 CHIP-8 游戏。它会解释 CHIP-8 指令（CPU），管理内存/寄存器与计时器，并提供游玩 ROM 所需的简单显示与键盘输入。',
      projectTwoTitle: '编辑感作品展示界面',
      projectTwoDescription:
        '一个以排版为核心的 React 展示层，用克制动效与灵活内容结构呈现文章和实验。',
      projectThreeTitle: '研究到任务的自动化流水线',
      projectThreeDescription:
        '将零散研究笔记整理为结构化任务，并以小步可审阅方式持续交付。',
      projectFourTitle: '链上工作流快照系统',
      projectFourDescription:
        '一个轻量数据层，跟踪钱包与协议事件，并输出可读的日常状态快照。',
    },
  },
  ru: {
    translation: {
      blog: 'Блог',
      home: 'Главная',
      projects: 'Проекты',
      github: 'GitHub',
      contact: 'Контакты',
      bio: 'Я студент компьютерных наук, изучаю AI и Web3, создаю инструменты для автоматизации и улучшения рабочих процессов. Иногда делюсь идеями на YouTube.',
      copied: 'Скопировано в буфер!',
      blogIntro:
        'Здесь заметки про AI, Web3 и системы, которые я создаю. Тут же будут длинные статьи и эксперименты.',
      blogPostTitle: 'Добро пожаловать',
      blogPostDate: '12 марта 2026',
      blogPostExcerpt:
        'Практичный разбор легкой архитектуры агентов, локального тулчейна и подхода к поддержке промптов.',
      blogPostBodyOne:
        'Я делю агентов на узкие роли с четкими границами инструментов и предсказуемыми контрактами ввода/вывода. Это ускоряет итерации и делает поведение системы стабильнее.',
      blogPostBodyTwo:
        'Главный эффект дает сокращение промпта и перенос повторяемой логики в типизированные утилиты, которые используются во всех сценариях.',
      blogBack: 'Назад в блог',
      blogSectionOne: 'Почему узкие агенты лучше',
      blogSectionTwo: 'Поддержка промптов на практике',
      blogPostBodyThree:
        'Универсальные ассистенты полезны, но узкоспециализированных агентов проще оценивать, дешевле запускать и легче сопровождать.',
      blogPostBodyFour:
        'Когда у каждого инструмента одна роль, разбор ошибок превращается из поиска наугад в повторяемый процесс.',
      blogPostQuote:
        'Небольшой агент с четкими границами обычно надежнее большого агента с размытой задачей.',
      blogPostBodyFive:
        'Я отношусь к промптам как к коду: маленькие изменения, явные допущения и проверки на регрессии.',
      projectsIntro:
        'Здесь будут собраны мои инструменты и эксперименты по AI-воркфлоу, автоматизации и интерфейсам.',
      projectsSelectedWork: 'Избранные работы',
      projectsImagePlaceholder: 'Превью скоро',
      projectsTechLabel: 'Используемые технологии',
      projectsLinkView: 'Смотреть проект',
      projectsLinkGithub: 'GitHub',
      projectsLinkWriteup: 'Разбор',
      projectOneTitle: 'Bloomit',
      projectOneDescription:
        'Мотивационный инструмент визуализации, который превращает историю коммитов GitHub в растущее фрактальное дерево. Вдохновленный идеей фокуса из Forest, он использует p5.js, чтобы отображать коммиты как ветвящееся развитие и превращать активность разработки в живую визуальную запись последовательности и прогресса.',
      projectChip8Title: 'Эмулятор Chip-8',
      projectChip8Description:
        'Запускает классические игры CHIP-8 через эмуляцию исходной виртуальной машины. Интерпретирует инструкции CHIP-8 (CPU), управляет памятью/регистрами и таймерами, а также дает простой дисплей и ввод с клавиатуры для запуска ROM.',
      projectTwoTitle: 'Редакционный портфельный слой',
      projectTwoDescription:
        'Типографически выверенная React-поверхность для публикации заметок и экспериментов со спокойной анимацией.',
      projectThreeTitle: 'Pipeline от исследования к задачам',
      projectThreeDescription:
        'Автоматизация, которая превращает сырые заметки в структурированные задачи и выпускает их малыми шагами.',
      projectFourTitle: 'Снапшоты ончейн-воркфлоу',
      projectFourDescription:
        'Легкий слой данных, который отслеживает события кошельков и протоколов и собирает удобные ежедневные сводки.',
    },
  },
}

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
})

export default i18n
