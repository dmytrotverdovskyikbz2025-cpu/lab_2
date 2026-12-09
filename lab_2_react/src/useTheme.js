import { useEffect, useState } from 'react'

function themeByTime(date = new Date()) {
  const hours = date.getHours()
  return hours >= 7 && hours < 21 ? 'light' : 'dark'
}

export function useTheme() {
  const [theme, setTheme] = useState(themeByTime)

  // Ручний вибір діє до наступної межі 07:00 або 21:00.
  useEffect(() => {
    let previous = themeByTime()
    const timer = setInterval(() => {
      const current = themeByTime()
      if (current !== previous) {
        previous = current
        setTheme(current)
      }
    }, 30_000)
    return () => clearInterval(timer)
  }, [])

  const toggleTheme = () =>
    setTheme((current) => (current === 'light' ? 'dark' : 'light'))

  return { theme, toggleTheme }
}
