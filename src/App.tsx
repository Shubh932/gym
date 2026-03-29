import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Services } from './components/Services';
import { Classes } from './components/Classes';
import { Pricing } from './components/Pricing';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-neon selection:text-zinc-950">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Services />
        <Classes />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
}
