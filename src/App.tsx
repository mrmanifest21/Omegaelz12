import { useEffect } from 'react';
import { useLenis } from './hooks/useLenis';
import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import Stats from './sections/Stats';
import Manifesto from './sections/Manifesto';
import Anatomy from './sections/Anatomy';
import Process from './sections/Process';
import Tiers from './sections/Tiers';
import AIPackages from './sections/AIPackages';
import IndividualServices from './sections/IndividualServices';
import Footer from './sections/Footer';
import { siteConfig } from './config';

function App() {
  useLenis();

  useEffect(() => {
    document.title = siteConfig.siteTitle || '';
    document.documentElement.lang = siteConfig.language || '';

    let metaDescription = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.name = 'description';
      document.head.appendChild(metaDescription);
    }
    metaDescription.content = siteConfig.siteDescription || '';
  }, []);

  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Stats />
        <Manifesto />
        <Anatomy />
        <Process />
        <Tiers />
        <AIPackages />
        <IndividualServices />
        <Footer />
      </main>
    </>
  );
}

export default App;
