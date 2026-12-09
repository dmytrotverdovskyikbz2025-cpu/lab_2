import Section from './Section'

const linkClass =
  'text-indigo-700 underline underline-offset-4 hover:text-indigo-500 dark:text-indigo-300'

function Contacts() {
  return (
    <Section title="Контакти">
      <address className="space-y-2 wrap-anywhere not-italic">
        <p>Львів, Україна</p>
        <p>
          <a className={linkClass} href="mailto:dmytro.tverdovskyi.kbz.2025@lpnu.ua">
            dmytro.tverdovskyi.kbz.2025<wbr />@lpnu.ua
          </a>
        </p>
        <p>
          <a className={linkClass} href="https://github.com/dmytrotverdovskyikbz2025-cpu">
            GitHub
          </a>
        </p>
      </address>
    </Section>
  )
}

export default Contacts
