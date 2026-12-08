
import { Suspense, lazy } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import Navbar from './components/Navbar';
import Banner from './components/Banner';
import AboutMe from './components/About';
import Contact from './components/Contact';
import Loader from './components/Loader';
import { ScrollTimeline } from './components/lightswind/scroll-timeline';
import SEO from './components/SEO';

const Projects = lazy(() => import('./components/Projects'));
const Certificates = lazy(() => import('./components/Certificates'));
const Skills = lazy(() => import("./components/Skills"));
const Reviews = lazy(() => import('./components/Reviews'));
const Chatbot = lazy(() => import('./components/Chatbot'));
const Experience = lazy(() => import('./components/Experience'));
const SocialStats = lazy(() => import('./components/SocialStats'));

const App = () => {
  return (
    <HelmetProvider>
      <SEO 
        title="Muhammad Fahad (Dev Fahad Gul) | Full Stack Software Engineer" 
        description="Muhammad Fahad, Full Stack Software Engineer at AitchTech. Builds RAG and AI systems, SaaS platforms and real-time apps with React, Next.js, NestJS, FastAPI and PostgreSQL." 
        name="Muhammad Fahad" 
        type="website" 
      />
      <div className="font-poppins">
        <Navbar />
        <Banner />
        <ScrollTimeline/>
        <AboutMe />
        <Suspense fallback={<div className="h-96 flex items-center justify-center"><Loader /></div>}>
          <Experience />
          <Reviews />
          <Skills />
          <Projects />
          <Certificates />
          <SocialStats />
        </Suspense>
        <Contact />
        <Suspense fallback={null}>
          <Chatbot />
        </Suspense>
      </div>
    </HelmetProvider>
  );
};

export default App;

