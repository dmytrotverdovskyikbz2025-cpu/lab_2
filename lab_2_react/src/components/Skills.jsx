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
      <ul>
        {skills.map((skill) => (
          <li key={skill}>
            {skill}
          </li>
        ))}
      </ul>
    </Section>
  )
}

export default Skills
