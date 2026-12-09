import { useEffect, useState } from 'react'

const KEYS = ['userAgent', 'platform']

function Footer() {
  const [info, setInfo] = useState({})

  useEffect(() => {
    localStorage.setItem('userAgent', navigator.userAgent)
    localStorage.setItem('platform', navigator.platform)
    setInfo(
      Object.fromEntries(KEYS.map((key) => [key, localStorage.getItem(key)])),
    )
  }, [])

  return (
    <footer className="border-t border-slate-300 px-6 py-6 text-slate-600 dark:border-slate-700 dark:text-slate-400">
      <div className="mx-auto max-w-5xl">
        <p>Дмитро Твердовський, 2026</p>
        <h2 className="mt-4 font-semibold">Дані браузера з localStorage</h2>
        <dl className="mt-2 text-sm">
          {KEYS.map((key) => (
            <div key={key} className="flex gap-3">
              <dt className="w-24 shrink-0">{key}</dt>
              <dd className="min-w-0 break-words">{info[key]}</dd>
            </div>
          ))}
        </dl>
      </div>
    </footer>
  )
}

export default Footer
