import { useEffect, useRef, useState } from 'react'

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xjyregbd'
const MODAL_DELAY_MS = 60000 // 1 хвилина

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false)
  const dismissedRef = useRef(false)

  // Автоматичне відкриття через 1 хвилину перебування на сайті + ручне відкриття за подією
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!dismissedRef.current) {
        setIsOpen(true)
      }
    }, MODAL_DELAY_MS)

    const onOpenEvent = () => {
      clearTimeout(timer)
      setIsOpen(true)
    }

    window.addEventListener('open-contact-modal', onOpenEvent)

    return () => {
      clearTimeout(timer)
      window.removeEventListener('open-contact-modal', onOpenEvent)
    }
  }, [])

  const handleClose = () => {
    dismissedRef.current = true
    setIsOpen(false)
  }

  if (!isOpen) {
    return null
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) handleClose()
      }}
    >
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-1 flex items-center justify-between">
          <h2
            id="contact-modal-title"
            className="text-lg font-bold text-slate-900 dark:text-white"
          >
            Зворотний зв’язок
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Закрити модальне вікно"
            className="cursor-pointer rounded-lg px-2 py-1 text-xl leading-none text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            &times;
          </button>
        </div>

        <p className="mb-4 text-xs text-slate-500 dark:text-slate-400">
          Заповніть форму, щоб надіслати повідомлення на електронну пошту.
        </p>

        <form action={FORMSPREE_ENDPOINT} method="POST" className="space-y-3">
          <div>
            <label
              htmlFor="react-contact-name"
              className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              Ім’я
            </label>
            <input
              id="react-contact-name"
              type="text"
              name="name"
              required
              placeholder="Ваше ім’я"
              className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          <div>
            <label
              htmlFor="react-contact-email"
              className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              Email
            </label>
            <input
              id="react-contact-email"
              type="email"
              name="email"
              required
              placeholder="name@example.com"
              className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          <div>
            <label
              htmlFor="react-contact-phone"
              className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              Номер телефону
            </label>
            <input
              id="react-contact-phone"
              type="tel"
              name="phone"
              required
              placeholder="+380 00 000 00 00"
              className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          <div>
            <label
              htmlFor="react-contact-message"
              className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              Повідомлення
            </label>
            <textarea
              id="react-contact-message"
              name="message"
              rows={4}
              required
              placeholder="Введіть текст повідомлення..."
              className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="cursor-pointer rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Закрити
            </button>
            <button
              type="submit"
              className="cursor-pointer rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-500"
            >
              Надіслати
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ContactForm
