import Header from './components/Header';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Footer from './components/Footer';

function App() {
  return (
    <div>
      <Header
        name="Кирило Шистко"
        role="Студент з кібербезпеки, розробник ігор, junior QA"
      />
      <main>
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
      </main>
      <Footer email="your.email@example.com" github="your-username" />
    </div>
  );
}

export default App;
