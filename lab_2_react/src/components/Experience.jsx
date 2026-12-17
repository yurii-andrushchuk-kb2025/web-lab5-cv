function Experience() {
  return (
    <section
      aria-labelledby="experience-heading"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-lg dark:hover:border-slate-700"
    >
      <h2
        id="experience-heading"
        className="mb-4 border-b border-slate-200 pb-2 text-lg font-semibold tracking-wide text-slate-900 dark:border-slate-800 dark:text-white"
      >
        Досвід роботи
      </h2>
      <article>
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">Parsec Studio</h3>
          <p className="text-xs font-medium text-indigo-600 dark:text-indigo-300">
            Моушн-дизайнер / Video Editor · <time dateTime="2021">2021</time> — <time dateTime="2026">2026</time>
          </p>
        </div>
        <ul className="list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-slate-600 marker:text-indigo-500 dark:text-slate-300 dark:marker:text-indigo-400">
          <li>
            <strong className="font-semibold text-slate-900 dark:text-slate-100">Повний цикл та артдирекшн:</strong> вів ролики від сценарію до готового відео, визначав візуальний напрям, поєднував анімацію, монтаж і звук.
          </li>
          <li>
            <strong className="font-semibold text-slate-900 dark:text-slate-100">Відеомонтаж:</strong> монтував рекламні та продуктові ролики, вибудовував темп і переходи, підбирав музику та виконував саунддизайн.
          </li>
          <li>
            <strong className="font-semibold text-slate-900 dark:text-slate-100">Моушн-дизайн та 3D:</strong> створював 2D- і 3D-анімацію, анімував інтерфейси, збирав сцени, налаштовував освітлення та рендер.
          </li>
          <li>
            <strong className="font-semibold text-slate-900 dark:text-slate-100">VFX та композитинг:</strong> інтегрував графіку у відео, виконував трекінг, заміну екранів, cleanup і видалення небажаних відображень.
          </li>
          <li>
            <strong className="font-semibold text-slate-900 dark:text-slate-100">Ігрові синематики:</strong> працював із ригами й анімацією персонажів, записував рухи та міміку, виставляв камери для трейлерів і катсцен.
          </li>
          <li>
            <strong className="font-semibold text-slate-900 dark:text-slate-100">AI-відео:</strong> створював генеративні матеріали та поєднував їх із відзнятим відео, 3D і UI-графікою у фінальному ролику.
          </li>
        </ul>
      </article>
    </section>
  )
}

export default Experience
