import { useEffect, useState } from 'react'

const VARIANT_NUMBER = 1
const COMMENTS_URL = `https://jsonplaceholder.typicode.com/posts/${VARIANT_NUMBER}/comments`

function Reviews() {
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isMounted = true

    async function fetchComments() {
      try {
        const response = await fetch(COMMENTS_URL)
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`)
        }
        const data = await response.json()
        if (isMounted) {
          setComments(data)
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Помилка завантаження відгуків')
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    fetchComments()

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <section
      aria-labelledby="reviews-heading"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-lg dark:hover:border-slate-700"
    >
      <h2
        id="reviews-heading"
        className="mb-4 border-b border-slate-200 pb-2 text-lg font-semibold tracking-wide text-slate-900 dark:border-slate-800 dark:text-white"
      >
        Відгуки попередніх роботодавців
      </h2>

      {loading && (
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Завантаження відгуків...
        </p>
      )}

      {error && (
        <p className="text-sm text-rose-600 dark:text-rose-400">
          Не вдалося завантажити відгуки: {error}
        </p>
      )}

      {!loading && !error && (
        <div className="space-y-3">
          {comments.map((comment) => (
            <article
              key={comment.id}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {comment.name}
                </h3>
                <span className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                  {comment.email}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {comment.body}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default Reviews
