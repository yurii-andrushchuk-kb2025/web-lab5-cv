function Header({ theme, onToggleTheme, onOpenContact }) {
  const isDark = theme === 'dark'

  return (
    <header className="relative overflow-hidden rounded-2xl border border-slate-300 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 p-6 shadow-xl sm:p-8 dark:border-slate-800">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Андрущук Юрій
          </h1>
          <p className="text-lg font-medium text-indigo-400">
            Моушн-дизайнер / Video Editor
          </p>
          <p className="text-sm text-slate-300">
            2D / 3D · Артдирекшн · VFX та композитинг · AI-відео
          </p>
          <p className="pt-1">
            <span className="inline-flex items-center rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3 py-1 text-xs font-medium text-indigo-200">
              Львів, Україна · Англійська — B2
            </span>
          </p>
        </div>

        <div className="flex flex-col gap-4 md:items-end">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-600/70 bg-slate-800/80 px-3.5 py-1.5 text-xs font-semibold text-slate-100 transition hover:border-indigo-400/60 hover:bg-slate-700"
            >
              <span aria-hidden="true">{isDark ? '☀️' : '🌙'}</span>
              <span>{isDark ? 'Денна тема' : 'Нічна тема'}</span>
            </button>
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex cursor-pointer items-center rounded-full bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-500"
            >
              Зворотний зв’язок
            </button>
          </div>

          <address className="not-italic">
            <ul className="flex flex-col gap-2 text-sm text-slate-300">
              <li>
                <span className="text-slate-400">Telegram: </span>
                <a
                  href="https://t.me/yurii_andrushchuk"
                  className="inline-block rounded-md px-1.5 py-0.5 font-medium text-indigo-300 transition hover:bg-indigo-500/20 hover:text-white"
                >
                  @yurii_andrushchuk
                </a>
              </li>
              <li>
                <span className="text-slate-400">Портфоліо: </span>
                <a
                  href="https://andrushchuk.framer.website/"
                  className="inline-block rounded-md px-1.5 py-0.5 font-medium text-indigo-300 transition hover:bg-indigo-500/20 hover:text-white"
                >
                  andrushchuk.framer.website
                </a>
              </li>
              <li>
                <span className="text-slate-400">Шоуріл: </span>
                <a
                  href="https://vimeo.com/1232111400"
                  className="inline-block rounded-md px-1.5 py-0.5 font-medium text-indigo-300 transition hover:bg-indigo-500/20 hover:text-white"
                >
                  vimeo.com/1232111400
                </a>
              </li>
            </ul>
          </address>
        </div>
      </div>
    </header>
  )
}

export default Header
