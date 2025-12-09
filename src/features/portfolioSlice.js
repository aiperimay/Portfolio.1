import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  about: {
    intro:
      'Frontend-разработчица, собираю быстрые и красивые интерфейсы на React. Люблю прорабатывать UX, автоматизировать сборки и настраивать понятную архитектуру.',
    achievements: [
      'Сократила время сборки проекта на 35% благодаря оптимизации бандла и кэшированию.',
      'Запустила личное портфолио с адаптивным дизайном и анимациями, увеличив конверсию откликов.',
      'Настроила дизайн-систему для команды из 5 разработчиков, что ускорило разработку новых экранов.',
    ],
    works: [
      'Редизайн лендинга образовательной платформы с ростом CTR на 22%.',
      'Интерфейс внутренней CRM: фильтры, таблицы, чарты, дашборды.',
      'Мобильные версии ключевых страниц с Lighthouse Performance 90+.',
    ],
  },
  education: [
    {
      place: 'Онлайн-курсы по Frontend',
      description: 'Современный React, Redux Toolkit, анимации, UX-паттерны.',
      period: '2022 — 2024',
    },
    {
      place: 'Самообразование',
      description: 'Практика по open-source проектам, чтение документации и гайды по UI/UX.',
      period: 'Постоянно',
    },
  ],
  projects: [
    {
      title: 'Интерактивное портфолио',
      description:
        'SPA на React с анимированными секциями, кастомным хедером и плавной прокруткой.',
      tech: ['React', 'Redux Toolkit', 'Tailwind CSS', 'Vite'],
      image:
        'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
      link: 'https://github.com/aiperimay/interactive-portfolio',
    },
    {
      title: 'Дашборд аналитики',
      description:
        'Админ-панель с графиками, фильтрами и таблицами. Реализована клиентская пагинация и сохранение состояний.',
      tech: ['React', 'Recharts', 'Tailwind', 'Redux'],
      image:
        'https://images.unsplash.com/photo-1454165205744-3b78555e5572?auto=format&fit=crop&w=1200&q=80',
      link: 'https://github.com/aiperimay/analytics-dashboard',
    },
    {
      title: 'UI-компоненты',
      description:
        'Набор переиспользуемых компонентов: модальные окна, карточки, кнопки, формы с валидацией.',
      tech: ['React', 'TypeScript', 'Storybook', 'Tailwind'],
      image:
        'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=80',
      link: 'https://github.com/aiperimay/ui-kit',
    },
  ],
  contacts: {
    phone: '0223273159',
    telegram: '@aiperi_001',
    instagram: 'rgshbv_pr',
    github: 'aiperimay',
    email: 'hello@aiperi.dev',
  },
}

const portfolioSlice = createSlice({
  name: 'portfolio',
  initialState,
  reducers: {},
})

export const selectPortfolio = (state) => state.portfolio
export default portfolioSlice.reducer

