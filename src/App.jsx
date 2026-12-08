import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Creator from './components/Creator';
import Skills from './components/Skills';
import Certificates from './components/Certificates';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import ChatLauncher from './components/ChatLauncher';
import useReveal from './hooks/useReveal';

export default function App() {
  useReveal();
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-zinc-900 focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Experience />
        <Projects />
        <Creator />
        <Skills />
        <Certificates />
        <Testimonials />
      </main>
      <Contact />
      <ChatLauncher />
    </>
  );
}
