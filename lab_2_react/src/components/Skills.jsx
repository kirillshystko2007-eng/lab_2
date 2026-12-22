const technical = [
  'Roblox Studio',
  'Базове тестування ігор',
  'Основи HTML, React та Git',
];

const languages = [
  'Українська — рідна',
  'Російська — вільно',
  'Англійська — B2',
  'Польська — A1–A2',
];

function Skills() {
  return (
    <section id="skills">
      <h2>Навички</h2>
      <h3>Технічні</h3>
      <ul>
        {technical.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <h3>Мови</h3>
      <ul>
        {languages.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export default Skills;
