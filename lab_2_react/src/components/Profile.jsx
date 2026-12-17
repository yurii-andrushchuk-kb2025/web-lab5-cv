function Profile() {
  return (
    <section
      aria-labelledby="profile-heading"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-lg dark:hover:border-slate-700"
    >
      <h2
        id="profile-heading"
        className="mb-3 border-b border-slate-200 pb-2 text-lg font-semibold tracking-wide text-slate-900 dark:border-slate-800 dark:text-white"
      >
        Професійний профіль
      </h2>
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        Моушн-дизайнер і відеомонтажер із досвідом артдирекшну рекламних роликів.
        Вів відеопроєкти від сценарію та візуального рішення до фінального монтажу,
        звуку й рендеру. Поєдную 2D- та 3D-анімацію, VFX і генеративні матеріали
        для реклами, продуктових відео та ігрових синематиків.
      </p>
    </section>
  )
}

export default Profile
