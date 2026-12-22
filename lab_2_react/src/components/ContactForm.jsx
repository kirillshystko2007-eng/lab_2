import { useEffect, useRef, useState } from 'react';

// Адреса форми на formspree.io
const FORM_URL = 'https://formspree.io/f/mqpbgpka';
const DELAY = 60000; // 1 хвилина

const inputStyle =
  'mt-1 w-full rounded-lg border border-stone-500 px-3 py-2 focus-visible:outline-2 focus-visible:outline-orange-500';

function markAsSeen() {
  sessionStorage.setItem('feedbackSeen', 'yes');
}

function Modal({ onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!dialogRef.current.open) dialogRef.current.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      onCancel={onClose}
      aria-labelledby="feedback-title"
      className="m-auto w-[min(30rem,calc(100%-2rem))] rounded-xl bg-white p-7 text-stone-800 shadow-lg backdrop:bg-black/65 dark:bg-stone-900 dark:text-stone-200"
    >
      <h2
        id="feedback-title"
        className="mb-5 font-serif text-2xl font-bold text-orange-700 dark:text-orange-400"
      >
        Зворотний зв'язок
      </h2>
      <form
        action={FORM_URL}
        method="POST"
        onSubmit={markAsSeen}
        className="grid gap-4"
      >
        <label className="font-semibold">
          Ім'я
          <input
            type="text"
            name="name"
            autoComplete="name"
            required
            className={inputStyle}
          />
        </label>
        <label className="font-semibold">
          Email
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            className={inputStyle}
          />
        </label>
        <label className="font-semibold">
          Номер телефону
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            className={inputStyle}
          />
        </label>
        <label className="font-semibold">
          Повідомлення
          <textarea name="message" rows="4" required className={inputStyle} />
        </label>
        <div className="flex gap-3">
          <button
            type="submit"
            className="cursor-pointer rounded-lg bg-orange-700 px-4 py-2 font-semibold text-white hover:bg-orange-800"
          >
            Надіслати
          </button>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg border border-stone-500 px-4 py-2 hover:bg-stone-200 dark:hover:bg-stone-800"
          >
            Закрити
          </button>
        </div>
      </form>
    </dialog>
  );
}

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Не показуємо вікно вдруге протягом однієї сесії
    if (sessionStorage.getItem('feedbackSeen')) return;

    const timer = setTimeout(() => setIsOpen(true), DELAY);
    return () => clearTimeout(timer);
  }, []);

  function handleClose() {
    markAsSeen();
    setIsOpen(false);
  }

  return <>{isOpen && <Modal onClose={handleClose} />}</>;
}

export default ContactForm;
