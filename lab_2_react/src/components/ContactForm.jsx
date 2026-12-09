import { useEffect, useState } from 'react'

// Замініть YOUR_FORM_ID на код своєї форми з formspree.io
const FORM_URL = 'https://formspree.io/f/YOUR_FORM_ID'
const MODAL_DELAY = 60_000
const MODAL_KEY = 'contactShown'

const fields = [
  { name: 'name', label: "Ім'я", type: 'text', maxLength: 100 },
  { name: 'email', label: 'Email', type: 'email', maxLength: 254 },
  { name: 'phone', label: 'Номер телефону', type: 'tel', maxLength: 30 },
]
const inputClass =
  'mt-1 w-full rounded-lg border border-slate-400 bg-transparent px-3 py-2'
const buttonClass =
  'cursor-pointer rounded-lg bg-indigo-700 px-4 py-2 text-white hover:bg-indigo-600'

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false)

  function open() {
    sessionStorage.setItem(MODAL_KEY, 'true')
    setIsOpen(true)
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      // Якщо форму вже бачили в цій вкладці, не показуємо її вдруге.
      if (!sessionStorage.getItem(MODAL_KEY)) {
        open()
      }
    }, MODAL_DELAY)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <button type="button" onClick={open} className={buttonClass}>
        Написати мені
      </button>
      {isOpen && (
        <div className="fixed inset-0 z-10 grid place-items-center overflow-y-auto bg-black/60 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-900"
          >
            <h2 id="contact-title" className="text-2xl font-semibold">
              Зворотний зв'язок
            </h2>
            <form action={FORM_URL} method="POST" className="mt-4 space-y-3">
              {fields.map(({ label, ...field }, index) => (
                <label key={field.name} className="block">
                  {label}
                  <input
                    {...field}
                    required
                    autoFocus={index === 0}
                    className={inputClass}
                  />
                </label>
              ))}
              <label className="block">
                Повідомлення
                <textarea
                  name="message"
                  rows="4"
                  maxLength={2000}
                  required
                  className={inputClass}
                />
              </label>
              <div className="flex gap-3">
                <button type="submit" className={buttonClass}>
                  Надіслати
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="cursor-pointer rounded-lg border border-slate-400 px-4 py-2"
                >
                  Закрити
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}

export default ContactForm
