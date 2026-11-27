import Navbar from '../components/layout/Navbar';
import Hero from '../components/sections/Hero';
import Projects from '../components/sections/Projects';
import Contact from '../components/sections/Contact';

export default function Home() {
  return (
    <main className="min-h-screen bg-background selection:bg-orange-500/30">
      <Navbar />
      <div className="max-w-6xl mx-auto">
        <Hero />
        <Projects />
        <Contact/>
      </div>
    </main>
  );
}