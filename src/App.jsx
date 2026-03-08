import About from './components/About';
import Header from './components/Header';
import Projects from './components/Projects';
import ProjectForm from './components/ProjectForm';
import Contact from './components/Contact';

export default function App() {
  const urlParams = new URLSearchParams(window.location.search);
  const isAdmin = urlParams.get('admin') === 'true';

  return (
    <>
      <Header />
      <main>
        <About />
        <Projects allowDelete={isAdmin} />
        {isAdmin && <ProjectForm />}
        <Contact />
      </main>
    </>
  );
}
