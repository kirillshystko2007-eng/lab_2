const links = [
  { id: 'about', label: 'Про мене' },
  { id: 'experience', label: 'Досвід роботи' },
  { id: 'projects', label: 'Проєкти' },
  { id: 'reviews', label: 'Відгуки' },
  { id: 'skills', label: 'Навички' },
  { id: 'education', label: 'Освіта' },
  { id: 'contacts', label: 'Контакти' },
];

function Header({ name, role, theme, onToggleTheme }) {
  return (
    <header className="border-b-4 border-orange-500 bg-stone-900 px-6 pt-14 pb-6 shadow-lg">
      <div className="mx-auto max-w-5xl">
        <h1 className="font-serif text-5xl font-bold text-white sm:text-7xl">
          {name}
        </h1>
        <p className="mt-4 text-xl tracking-wide text-orange-300">{role}</p>
        <nav aria-label="Розділи резюме">
          <ul className="-mx-3 mt-10 flex flex-wrap gap-2">
            {links.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className="block rounded-lg px-3 py-2 text-stone-200 transition hover:bg-orange-500 hover:text-stone-950 focus-visible:outline-2 focus-visible:outline-orange-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          onClick={onToggleTheme}
          className="mt-4 cursor-pointer rounded-lg border border-stone-400 px-4 py-2 text-white transition hover:border-orange-500 hover:bg-orange-500 hover:text-stone-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-300"
        >
          {theme === 'dark' ? 'Увімкнути денну тему' : 'Увімкнути нічну тему'}
        </button>
      </div>
    </header>
  );
}

export default Header;
