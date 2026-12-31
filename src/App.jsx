import './App.css';
import MountainBackground from './components/MountainBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ExtensionList from './components/ExtensionList';
import StudioShowcase from './components/StudioShowcase';
import Experience from './components/Experience';
import { Publications, Certifications, Achievements } from './components/Extras';
import Contact from './components/Contact';
import Footer from './components/Footer';
import useMagneticTilt from './components/useMagneticTilt';
import useScrollReveal from './hooks/useScrollReveal';

export default function App() {
  useMagneticTilt('.pcard');
  useScrollReveal();
  return (
    <>
      <MountainBackground />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <ExtensionList />
      <Experience />
      <Publications />
      <Certifications />
      <Achievements />
      <StudioShowcase />
      <Contact />
      <Footer />
    </>
  );
}
