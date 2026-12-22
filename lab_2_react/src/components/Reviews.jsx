import { useEffect, useState } from 'react';

const VARIANT = 19; // номер у журналі групи

function Reviews() {
  const [comments, setComments] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    const controller = new AbortController();

    async function loadComments() {
      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`,
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error(`Сервер відповів кодом ${response.status}`);
        }

        setComments(await response.json());
        setStatus('ready');
      } catch (error) {
        if (error.name === 'AbortError') return;
        console.error(error);
        setStatus('error');
      }
    }

    loadComments();

    // Скасовуємо запит, якщо компонент зник зі сторінки
    return () => controller.abort();
  }, []);

  return (
    <section
      id="reviews"
      className="rounded-xl border border-stone-300 bg-white p-6 shadow-lg sm:p-8 dark:border-stone-800 dark:bg-stone-900"
    >
      <h2 className="mb-5 font-serif text-2xl font-bold text-orange-700 dark:text-orange-400">
        Відгуки роботодавців
      </h2>
      <p className="mb-5 text-stone-600 dark:text-stone-400">
        Вигадані відгуки з навчального сервера JSONPlaceholder.
      </p>
      {status === 'loading' && <p role="status">Завантаження…</p>}
      {status === 'error' && (
        <p role="alert">
          Не вдалося завантажити відгуки. Перевірте інтернет і оновіть сторінку.
        </p>
      )}
      <div className="grid gap-4">
        {comments.map((comment) => (
          <article
            key={comment.id}
            className="rounded-xl bg-stone-100 p-5 wrap-anywhere dark:bg-stone-950"
          >
            <h3 className="mb-2 font-semibold text-stone-950 dark:text-white">
              {comment.name}
            </h3>
            <p className="text-stone-700 dark:text-stone-300">{comment.body}</p>
            <p className="mt-3 text-stone-600 dark:text-stone-400">
              {comment.email}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Reviews;
