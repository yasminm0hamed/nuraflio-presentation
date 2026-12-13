import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { TeamModalProvider } from './context/TeamModalContext';
import Hero from './sections/Hero';
import Team from './sections/Team';
import BehindTheScenes from './sections/BehindTheScenes';
import Journey from './sections/Journey';
import Product from './sections/Product';
import Connection from './sections/Connection';
import FinalCTA from './sections/FinalCTA';

export default function App() {
  return (
    // reducedMotion="user": transform/layout animations are disabled for people who ask for less motion
    <MotionConfig reducedMotion="user">
      <TeamModalProvider>
        <a href="#main" className="skip-link">تخطي إلى المحتوى</a>
        <Navbar />
        <main id="main">
          <Hero />
          <Team />
          <BehindTheScenes />
          <Journey />
          <Product />
          <Connection />
          <FinalCTA />
        </main>
        <Footer />
      </TeamModalProvider>
    </MotionConfig>
  );
}
