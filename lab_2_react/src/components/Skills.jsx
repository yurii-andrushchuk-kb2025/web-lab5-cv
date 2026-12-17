function Skills() {
  return (
    <section
      aria-labelledby="skills-heading"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-lg dark:hover:border-slate-700"
    >
      <h2
        id="skills-heading"
        className="mb-4 border-b border-slate-200 pb-2 text-lg font-semibold tracking-wide text-slate-900 dark:border-slate-800 dark:text-white"
      >
        Ключові навички
      </h2>
      <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
        <li className="rounded-xl border border-slate-200 bg-slate-50 p-3 transition hover:border-indigo-400/50 dark:border-slate-800/80 dark:bg-slate-950/50 dark:hover:border-indigo-500/40">
          <strong className="font-semibold text-indigo-700 dark:text-indigo-300">After Effects / Photoshop</strong> — просунуте володіння, анімація та композитинг.
        </li>
        <li className="rounded-xl border border-slate-200 bg-slate-50 p-3 transition hover:border-indigo-400/50 dark:border-slate-800/80 dark:bg-slate-950/50 dark:hover:border-indigo-500/40">
          <strong className="font-semibold text-indigo-700 dark:text-indigo-300">DaVinci Resolve</strong> — впевнений відеомонтаж, робота з темпом і ритмом.
        </li>
        <li className="rounded-xl border border-slate-200 bg-slate-50 p-3 transition hover:border-indigo-400/50 dark:border-slate-800/80 dark:bg-slate-950/50 dark:hover:border-indigo-500/40">
          <strong className="font-semibold text-indigo-700 dark:text-indigo-300">Blender / Unreal Engine</strong> — 3D-анімація, сцени, освітлення та рендер.
        </li>
        <li className="rounded-xl border border-slate-200 bg-slate-50 p-3 transition hover:border-indigo-400/50 dark:border-slate-800/80 dark:bg-slate-950/50 dark:hover:border-indigo-500/40">
          <strong className="font-semibold text-indigo-700 dark:text-indigo-300">Mocha / MetaHuman Animator</strong> — трекінг, робота з рухами й мімікою.
        </li>
        <li className="rounded-xl border border-slate-200 bg-slate-50 p-3 transition hover:border-indigo-400/50 dark:border-slate-800/80 dark:bg-slate-950/50 dark:hover:border-indigo-500/40">
          <strong className="font-semibold text-indigo-700 dark:text-indigo-300">Артдирекшн</strong> — візуальні рішення, постановка камер, цілісність ролика.
        </li>
        <li className="rounded-xl border border-slate-200 bg-slate-50 p-3 transition hover:border-indigo-400/50 dark:border-slate-800/80 dark:bg-slate-950/50 dark:hover:border-indigo-500/40">
          <strong className="font-semibold text-indigo-700 dark:text-indigo-300">Додатково:</strong> UI-анімація, VFX, cleanup, AI-відео та саунддизайн.
        </li>
      </ul>
    </section>
  )
}

export default Skills
