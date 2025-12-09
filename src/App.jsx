

import { useSelector } from 'react-redux'
import { selectPortfolio } from './features/portfolioSlice'

const navItems = [
  { id: 'about', label: 'Обо мне' },
  { id: 'education', label: 'Образование' },
  { id: 'projects', label: 'Мои проекты' },
  { id: 'contacts', label: 'Контакты' },
]

function App() {
  const { about, education, projects, contacts } = useSelector(selectPortfolio)

  return (
    <div className="text-white">
      <header className="fixed top-0 left-0 right-0 z-50 shadow-lg">
        <div className="bg-gradient-to-r from-[rgb(80,40,50)] to-[rgb(101,67,33)] backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <div className="text-lg font-semibold tracking-wide">Портфолио Айпери</div>
            <nav className="hidden gap-4 text-sm font-medium md:flex">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  className="rounded-full px-4 py-2 transition-all duration-200 hover:bg-white/15"
                  href={`#${item.id}`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <a
              href="#projects"
              className="btn-gradient rounded-full px-4 py-2 text-sm font-semibold md:hidden"
            >
              Проекты
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto mt-24 max-w-6xl px-4 pb-16 md:px-6 lg:px-8">
        <section
          id="about"
          className="section-anchor grid gap-8 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl lg:grid-cols-[1.2fr,1fr]"
        >
          <div className="flex flex-col gap-4">
            <p className="text-sm uppercase tracking-[0.2em] text-white/70">Привет, я Айпери</p>
            <h1 className="text-3xl font-bold leading-tight md:text-4xl">
              Создаю интерфейсы с акцентом на детали, анимации и стабильность.
            </h1>
            <p className="text-white/80">{about.intro}</p>
            <div className="flex flex-wrap gap-3">
              {['React', 'Redux', 'Tailwind CSS', 'Vite', 'UI/UX'].map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/80"
                >
                  {skill}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <a className="btn-gradient rounded-full px-6 py-3 font-semibold" href="#projects">
                Смотреть проекты
              </a>
              <a
                className="rounded-full border border-white/20 px-6 py-3 font-semibold text-white/90 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/40"
                href="#contacts"
              >
                Связаться
              </a>
            </div>
          </div>
          <div className="glass-panel rounded-2xl p-6">
            <h3 className="mb-4 text-xl font-semibold">Мои достижения</h3>
            <ul className="space-y-3 text-white/85">
              {about.achievements.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3"
                >
                  <span className="mt-1 h-2 w-2 rounded-full bg-[rgb(101,67,33)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="works"
          className="section-anchor mt-12 grid gap-6 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl md:grid-cols-2"
        >
          <div>
            <h2 className="text-2xl font-semibold">Мои работы</h2>
            <p className="mt-2 text-white/80">
              Практические примеры коммерческих и pet-проектов. Всегда уделяю внимание адаптиву,
              удобству пользователя и качеству кода.
            </p>
          </div>
          <ul className="space-y-3 text-white/85">
            {about.works.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3"
              >
                <span className="mt-1 h-2 w-2 rounded-full bg-[rgb(101,67,33)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section
          id="education"
          className="section-anchor mt-12 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl"
        >
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-white/60">Образование</p>
              <h2 className="text-2xl font-semibold">Как я учусь</h2>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {education.map((item) => (
              <div
                key={item.place}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 transition-transform duration-200 hover:-translate-y-1 hover:shadow-glow"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold">{item.place}</h3>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/80">
                    {item.period}
                  </span>
                </div>
                <p className="mt-3 text-white/80">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="projects"
          className="section-anchor mt-12 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl"
        >
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-white/60">Мои проекты</p>
              <h2 className="text-2xl font-semibold">Карточки с проектами</h2>
            </div>
            <span className="text-sm text-white/70">Клик по кнопке — ссылка на репозиторий</span>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.title}
                className="glass-panel overflow-hidden rounded-2xl border border-white/10 transition-transform duration-200 hover:-translate-y-2 hover:shadow-glow"
              >
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    alt={project.title}
                    src={project.image}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                </div>
                <div className="space-y-4 p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold">{project.title}</h3>
                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/80">
                      {project.tech[0]}
                    </span>
                  </div>
                  <p className="text-white/80">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-gradient inline-flex w-full items-center justify-center rounded-xl px-4 py-3 font-semibold"
                  >
                    Подробнее
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="contacts"
          className="section-anchor mt-12 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl"
        >
          <div className="mb-6">
            <p className="text-sm uppercase tracking-[0.2em] text-white/60">Контакты</p>
            <h2 className="text-2xl font-semibold">Свяжитесь со мной</h2>
            <p className="mt-2 text-white/75">
              Открыта к предложениям: фронтенд, UI, анимации, дизайн-системы.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <ContactCard label="Телефон" value={contacts.phone} />
            <ContactCard label="Телеграм" value={contacts.telegram} href="https://t.me/aiperi_001" />
            <ContactCard
              label="Instagram"
              value={contacts.instagram}
              href="https://www.instagram.com/rgshbv_pr"
            />
            <ContactCard
              label="Github"
              value={contacts.github}
              href="https://github.com/aiperimay"
            />
            <ContactCard label="Email" value={contacts.email} href={`mailto:${contacts.email}`} />
          </div>
        </section>
      </main>
    </div>
  )
}

function ContactCard({ label, value, href }) {
  const content = (
    <div className="flex h-full flex-col justify-between gap-2 rounded-2xl border border-white/10 bg-white/5 p-4 transition-transform duration-200 hover:-translate-y-1 hover:shadow-glow">
      <p className="text-xs uppercase tracking-[0.2em] text-white/60">{label}</p>
      <p className="text-lg font-semibold text-white">{value}</p>
    </div>
  )

  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer">
        {content}
      </a>
    )
  }
  return content
}

export default App
