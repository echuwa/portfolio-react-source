import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatusTicker from './components/StatusTicker';
import About from './components/About';
import Services from './components/Services';
import DeveloperTerminal from './components/DeveloperTerminal';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingMobileBar from './components/FloatingMobileBar';

function App() {
  return (
    <div className="min-h-screen bg-[#050c1a] text-[#e8edf5] selection:bg-[#4f9eff] selection:text-white pb-16 md:pb-0">
      <Navbar />
      <Hero />
      <StatusTicker />
      <About />
      <Services />
      <DeveloperTerminal />
      <Projects />
      <Skills />
      <Experience />
      <Contact />
      <Footer />
      <FloatingMobileBar />
    </div>
  );
}

export default App;
