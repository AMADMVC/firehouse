import { Hero } from './components/Hero';
import { LandingSections } from './components/LandingSections';
import { MagneticCursor } from './components/MagneticCursor';
import { Navbar } from './components/Navbar';

export function App() {
  return (
    <>
      <MagneticCursor />
      <Navbar />
      <main>
        <Hero />
        <LandingSections />
      </main>
    </>
  );
}

export default App;
