const links = [
  { id: 'about', label: 'Про мене' },
  { id: 'experience', label: 'Досвід роботи' },
  { id: 'projects', label: 'Проєкти' },
  { id: 'skills', label: 'Навички' },
  { id: 'education', label: 'Освіта' },
  { id: 'contacts', label: 'Контакти' },
];

function Header({ name, role }) {
  return (
    <header>
      <h1>{name}</h1>
      <p>{role}</p>
      <nav aria-label="Розділи резюме">
        <ul>
          {links.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Header;
