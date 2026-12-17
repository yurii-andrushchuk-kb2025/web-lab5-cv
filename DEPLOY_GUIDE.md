# Покрокова інструкція для Лабораторної роботи №5 (GitHub + Vercel)

У папці `lab_5/` вже підготовлено чистий локальний Git-репозиторій:
- У корені (`./`): статичний сайт (`index.html`, `styles.css`, `script.js`) — для **Частини 1**.
- У підпапці (`lab_2_react/`): React + Vite + Tailwind CSS застосунок з усіма функціями Лаб 4 (`Footer`, `Reviews`, `ContactForm`, перемикач теми) — для **Частини 2**.
- У `.gitignore` виключено `node_modules/` та `dist/`.

---

## Крок 1–2. Публікація репозиторію на GitHub

1. Зайдіть на [https://github.com](https://github.com) (увійдіть або створіть акаунт).
2. Натисніть **New** (створити новий репозиторій):
   - **Repository name:** наприклад `web-lab5-cv`
   - **Visibility:** **Public**
   - **НЕ додавайте** README, `.gitignore` чи ліцензію (репозиторій має бути порожнім).
3. Натисніть **Create repository** і скопіюйте URL виду `https://github.com/<ВАШ_НІК>/web-lab5-cv.git`.
4. У терміналі на Mac виконайте:
   ```bash
   cd "lab_5"
   git remote add origin https://github.com/<ВАШ_НІК>/web-lab5-cv.git
   git branch -M main
   git push -u origin main
   ```
5. Оновіть сторінку репозиторію на GitHub — **зробіть скріншот** та збережіть посилання для звіту.

---

## Крок 3. Деплой Частини 1 (Статичний сайт) на Vercel

1. Перейдіть на [https://vercel.com](https://vercel.com) і натисніть **Sign Up** → **Continue with GitHub** (план **Hobby** — безкоштовний).
2. У дашборді Vercel натисніть **Add New… → Project**.
3. Оберіть ваш репозиторій `web-lab5-cv` і натисніть **Import**.
4. Перевірте параметри:
   - **Project Name:** наприклад `web-lab5-static`
   - **Framework Preset:** `Other`
   - **Root Directory:** `./` (корінь репозиторію, де лежить `index.html`)
5. Натисніть **Deploy**.
6. Після завершення перейдіть у **Continue to Dashboard**, відкрийте згенерований URL `https://....vercel.app`, **зробіть скріншот** та збережіть посилання.

---

## Крок 4. Оновлення та перевірка автодеплою

1. Внесіть будь-яку помітну зміну у `lab_5/index.html` або `lab_5/styles.css` (наприклад, змініть текст бейджа в `lab_5/index.html` з `Львів, Україна · Англійська — B2` на `Львів, Україна · Англійська — B2 · Deployed on Vercel`).
2. Закомітьте й запуште зміни:
   ```bash
   cd "lab_5"
   git add index.html
   git commit -m "Update header badge to verify Vercel auto-deploy"
   git push
   ```
3. Відкрийте вкладку **Commits** на GitHub, натисніть на новий коміт і **скопіюйте посилання на коміт** для звіту.
4. Через 10–30 секунд оновіть ваш сайт на `vercel.app` і переконайтеся, що зміна автоматично з’явилася.

---

## Частина 2. Деплой React-застосунку (`lab_2_react`) на Vercel

1. У панелі керування Vercel знову натисніть **Add New… → Project**.
2. Імпортуйте **той самий** репозиторій `web-lab5-cv`.
3. Налаштуйте параметри:
   - **Project Name:** наприклад `lab-2-react`
   - **Root Directory:** натисніть **Edit** і виберіть папку **`lab_2_react`**
   - **Framework Preset:** Vercel автоматично визначить **`Vite`**
   - Перевірте у **Build and Output Settings**:
     - **Build Command:** `npm run build`
     - **Output Directory:** `dist`
     - **Install Command:** `npm install`
4. Натисніть **Deploy**.
5. Після успішної збірки відкрийте URL React-застосунку, **зробіть скріншот** та додайте посилання у звіт `output/doc/Lab05_Андрущук_ЮА.docx`.

---

## Чеклист для звіту Лаб 5 (`Lab05_Андрущук_ЮА.docx`)

- [ ] Посилання на публічний GitHub-репозиторій + скріншот репозиторію
- [ ] Посилання на розгорнутий статичний сайт (Vercel) + скріншот
- [ ] Посилання на коміт з оновленням коду (підтвердження автодеплою)
- [ ] Посилання на розгорнутий React-застосунок (Vercel) + скріншот
