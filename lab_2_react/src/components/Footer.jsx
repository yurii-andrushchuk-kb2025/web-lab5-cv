import { useEffect, useState } from 'react'

function Footer() {
  const [storageEntries, setStorageEntries] = useState([])

  useEffect(() => {
    const info = {
      userAgent: navigator.userAgent,
      platform: navigator.userAgentData?.platform || navigator.platform || 'Невідомо',
      language: navigator.language,
      screenResolution: `${window.screen.width}x${window.screen.height}`,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    }

    Object.entries(info).forEach(([key, value]) => {
      localStorage.setItem(key, String(value))
    })

    const entries = Object.keys(localStorage).map((key) => ({
      key,
      value: localStorage.getItem(key) ?? '',
    }))

    queueMicrotask(() => {
      setStorageEntries(entries)
    })
  }, [])

  return (
    <footer className="mt-6 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white px-6 py-5 text-sm text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
      <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="font-medium text-slate-900 dark:text-slate-200">
          Резюме Юрія Андрущука
        </p>
        <p>
          <a
            href="https://t.me/yurii_andrushchuk"
            className="inline-flex items-center rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:scale-105 hover:bg-indigo-500"
          >
            Зв’язатися в Telegram
          </a>
        </p>
      </div>

      <details className="border-t border-slate-200 pt-3 dark:border-slate-800">
        <summary className="cursor-pointer select-none text-xs font-medium text-slate-500 transition hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200">
          Системна інформація (localStorage)
        </summary>
        <dl className="mt-2.5 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2 lg:grid-cols-3">
          {storageEntries.map(({ key, value }) => (
            <div
              key={key}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <dt className="font-semibold text-slate-800 dark:text-slate-200">{key}</dt>
              <dd className="mt-0.5 break-words text-slate-600 dark:text-slate-400">{value}</dd>
            </div>
          ))}
        </dl>
      </details>
    </footer>
  )
}

export default Footer
