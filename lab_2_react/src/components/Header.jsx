function Header({ theme, onToggleTheme }) {
  return (
    <header className="bg-indigo-900 px-6 py-12 text-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            Дмитро Твердовський
          </h1>
          <p className="mt-3 text-xl text-indigo-200">
            Студент групи КБ-21з, кібербезпека
          </p>
        </div>
        <button
          type="button"
          onClick={onToggleTheme}
          className="cursor-pointer rounded-lg border border-indigo-300 px-4 py-2 hover:bg-indigo-800"
        >
          {theme === 'light' ? 'Нічна тема' : 'Денна тема'}
        </button>
      </div>
    </header>
  )
}

export default Header
