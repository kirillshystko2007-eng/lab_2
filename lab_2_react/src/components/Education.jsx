function Education() {
  return (
    <section
      id="education"
      className="rounded-xl border border-stone-300 bg-white p-6 shadow-lg sm:p-8 dark:border-stone-800 dark:bg-stone-900"
    >
      <h2 className="mb-5 font-serif text-2xl font-bold text-orange-700 dark:text-orange-400">
        Освіта
      </h2>
      <article>
        <h3 className="mb-2 text-lg font-semibold text-stone-950 dark:text-white">
          Національний університет «Львівська політехніка»
        </h3>
        <p className="text-stone-700 dark:text-stone-300">
          Кібербезпека, <time dateTime="2025">2025</time>–
          <time dateTime="2029">2029</time>
        </p>
      </article>
    </section>
  );
}

export default Education;
