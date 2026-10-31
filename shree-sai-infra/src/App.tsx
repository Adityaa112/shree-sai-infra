import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Stats from './components/Stats/Stats';
import About from './components/About/About';
import Services from './components/Services/Services';
import Process from './components/Process/Process';
import WhyUs from './components/WhyUs/WhyUs';
import Founder from './components/Founder/Founder';
import Capabilities from './components/Capabilities/Capabilities';
import Products from './components/Products/Products';
import Projects from './components/Projects/Projects';
import Gallery from './components/Gallery/Gallery';
import Clients from './components/Clients/Clients';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import FloatingActions from './components/FloatingActions/FloatingActions';

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Stats />
        <About />
        <Services />
        <Process />
        <WhyUs />
        <Founder />
        <Capabilities />
        <Products />
        <Projects />
        <Gallery />
        <Clients />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
