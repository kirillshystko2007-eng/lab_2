const technical = [
  'Roblox Studio',
  'Базове тестування ігор',
  'Основи HTML, React та Git',
];

const languages = [
  { name: 'Українська', level: 'рідна' },
  { name: 'Російська', level: 'вільно' },
  { name: 'Англійська', level: 'B2' },
  { name: 'Польська', level: 'A1–A2' },
];

function Skills() {
  return (
    <section
      id="skills"
      className="rounded-xl border border-stone-300 bg-white p-6 shadow-lg sm:p-8 dark:border-stone-800 dark:bg-stone-900"
    >
      <h2 className="mb-5 font-serif text-2xl font-bold text-orange-700 dark:text-orange-400">
        Навички
      </h2>
      <h3 className="mb-3 text-lg font-semibold text-stone-950 dark:text-white">
        Технічні
      </h3>
      <ul className="mb-8 flex flex-wrap gap-2">
        {technical.map((item) => (
          <li
            key={item}
            className="rounded-lg bg-stone-200 px-3 py-1 text-stone-800 dark:bg-stone-800 dark:text-stone-200"
          >
            {item}
          </li>
        ))}
      </ul>
      <h3 className="mb-3 text-lg font-semibold text-stone-950 dark:text-white">
        Мови
      </h3>
      <ul className="divide-y divide-stone-300 dark:divide-stone-800">
        {languages.map(({ name, level }) => (
          <li
            key={name}
            className="flex justify-between py-2 text-stone-800 dark:text-stone-200"
          >
            {name}{' '}
            <span className="text-stone-600 dark:text-stone-400">{level}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Skills;
