function Experience() {
  return (
    <section
      id="experience"
      className="rounded-xl border border-stone-300 bg-white p-6 shadow-lg sm:p-8 dark:border-stone-800 dark:bg-stone-900"
    >
      <h2 className="mb-5 font-serif text-2xl font-bold text-orange-700 dark:text-orange-400">
        Досвід роботи
      </h2>
      <article>
        <h3 className="mb-2 text-lg font-semibold text-stone-950 dark:text-white">
          Розробник ігор, власні проєкти
        </h3>
        <ul className="list-disc space-y-1 pl-5 text-stone-700 marker:text-orange-500 dark:text-stone-300">
          <li>Створюю ігри в Roblox Studio за допомогою ШІ-інструментів.</li>
          <li>Працюю над картами, анімаціями та візуальними ефектами.</li>
        </ul>
      </article>
      <article className="mt-6 border-t border-stone-300 pt-6 dark:border-stone-800">
        <h3 className="mb-2 text-lg font-semibold text-stone-950 dark:text-white">
          Працівник фабрики
        </h3>
        <p className="text-stone-700 dark:text-stone-300">
          Острув-Великопольський, Польща. Із середини літа до вересня.
        </p>
      </article>
    </section>
  );
}

export default Experience;
