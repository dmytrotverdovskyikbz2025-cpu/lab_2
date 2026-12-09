import Section from './Section'

const skills = [
  'Python, FastAPI, SQLite',
  'HTML, CSS, JavaScript, React',
  'Git, pytest, Ruff',
  'Основи мереж і захисту інформації',
]

function Skills() {
  return (
    <Section title="Навички">
      <ul className="divide-y divide-slate-300 dark:divide-slate-700">
        {skills.map((skill) => (
          <li key={skill} className="py-2">
            {skill}
          </li>
        ))}
      </ul>
    </Section>
  )
}

export default Skills
