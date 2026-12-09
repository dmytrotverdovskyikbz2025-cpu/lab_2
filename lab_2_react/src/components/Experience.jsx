import ProjectCard from './ProjectCard'
import Section from './Section'

const projects = [
  {
    title: 'Монітор SSL/TLS-сертифікатів',
    description:
      'Консольна утиліта на Python. Знаходить прострочені сертифікати, слабкі підписи та короткі ключі, зберігає звіт у CSV або JSON.',
  },
  {
    title: 'Сервіс обліку навантаження серверів',
    description:
      'Web API на FastAPI із SQLite: фільтри, перевірка даних і пакетне додавання записів однією транзакцією.',
  },
  {
    title: 'Перегляд записів CVE',
    description:
      'Клієнт бази вразливостей NVD, який відбирає записи за оцінкою CVSS. Поведінку перевіряють автоматичні тести.',
  },
]

function Experience() {
  return (
    <Section title="Навчальні проєкти">
      <div className="space-y-4">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </Section>
  )
}

export default Experience
