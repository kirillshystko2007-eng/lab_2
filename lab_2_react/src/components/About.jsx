function About() {
  return (
    <section
      id="about"
      className="rounded-xl border border-stone-300 bg-white p-6 shadow-lg sm:p-8 dark:border-stone-800 dark:bg-stone-900"
    >
      <h2 className="mb-5 font-serif text-2xl font-bold text-orange-700 dark:text-orange-400">
        Про мене
      </h2>
      <p className="text-lg leading-relaxed text-stone-700 dark:text-stone-300">
        Навчаюся на кібербезпеці у Львівській політехніці та створюю власні ігри
        в{' '}
        <strong className="text-stone-950 dark:text-white">
          Roblox Studio
        </strong>
        . Граю в ігри 13 років і шукаю першу роботу в ІТ:{' '}
        <em>тестувальник ігор</em> або <em>junior QA</em>.
      </p>
    </section>
  );
}

export default About;
