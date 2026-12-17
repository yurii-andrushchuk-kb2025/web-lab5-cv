function Education() {
  return (
    <section
      aria-labelledby="education-heading"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-lg dark:hover:border-slate-700"
    >
      <h2
        id="education-heading"
        className="mb-3 border-b border-slate-200 pb-2 text-lg font-semibold tracking-wide text-slate-900 dark:border-slate-800 dark:text-white"
      >
        Освіта
      </h2>
      <h3 className="text-base font-bold text-slate-900 dark:text-white">
        Національний університет «Львівська політехніка»
      </h3>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
        Кібербезпека · <time dateTime="2025" className="font-medium text-indigo-600 dark:text-indigo-300">2025</time> — дотепер
      </p>
    </section>
  )
}

export default Education
