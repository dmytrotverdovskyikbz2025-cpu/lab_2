import { useEffect, useState } from 'react'
import Section from './Section'

const VARIANT = 25
const URL = `https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`

function Reviews() {
  const [comments, setComments] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        const response = await fetch(URL, { signal: controller.signal })
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`)
        }
        setComments(await response.json())
        setStatus('ready')
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('Не вдалося отримати коментарі:', error)
          setStatus('error')
        }
      }
    }

    load()
    return () => controller.abort()
  }, [])

  return (
    <Section title="Відгуки роботодавців">
      <p className="mb-4 text-slate-600 dark:text-slate-400">
        Вигадані коментарі з JSONPlaceholder
      </p>
      {status === 'loading' && <p>Завантаження…</p>}
      {status === 'error' && (
        <p>Не вдалося завантажити відгуки. Оновіть сторінку.</p>
      )}
      <ul className="space-y-4">
        {comments.map(({ id, name, email, body }) => (
          <li
            key={id}
            className="rounded-xl border border-slate-300 bg-white p-5 dark:border-slate-700 dark:bg-slate-900"
          >
            <h3 className="font-semibold">{name}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {email}
            </p>
            <p className="mt-2">{body}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export default Reviews
