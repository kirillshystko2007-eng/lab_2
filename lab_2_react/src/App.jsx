import { useEffect, useState } from 'react';
import Header from './components/Header';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Reviews from './components/Reviews';
import Skills from './components/Skills';
import Education from './components/Education';
import Footer from './components/Footer';
import ContactForm from './components/ContactForm';

function getThemeByTime() {
  const hours = new Date().getHours();
  return hours >= 7 && hours < 21 ? 'light' : 'dark';
}

function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    let themeByTime = getThemeByTime();
    setTheme(themeByTime);

    // Раз на секунду перевіряємо, чи настала 07:00 або 21:00.
    // Ручний вибір діє до наступної такої зміни.
    const timer = setInterval(() => {
      const current = getThemeByTime();
      if (current !== themeByTime) {
        themeByTime = current;
        setTheme(current);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  function toggleTheme() {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }

  return (
    <div className={theme}>
      <div className="min-h-screen bg-stone-100 font-sans text-stone-800 dark:bg-stone-950 dark:text-stone-200">
        <Header
          name="Кирило Шистко"
          role="Студент з кібербезпеки, розробник ігор, junior QA"
          theme={theme}
          onToggleTheme={toggleTheme}
        />
        <main className="mx-auto grid max-w-[67rem] items-start gap-6 px-6 py-10 md:grid-cols-3">
          <div className="grid gap-6 md:col-span-2">
            <About />
            <Experience />
            <Projects />
            <Reviews />
          </div>
          <div className="grid gap-6">
            <Skills />
            <Education />
          </div>
        </main>
        <Footer github="kirillshystko2007-eng" />
        <ContactForm />
      </div>
    </div>
  );
}

export default App;
