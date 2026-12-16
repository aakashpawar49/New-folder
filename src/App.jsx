import { useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FrontPage from '@/sections/front/FrontPage';
import Experience from '@/sections/experience/Experience';
import Projects from '@/sections/projects/Projects';
import Skills from '@/sections/skills/Skills';
import Education from '@/sections/education/Education';
import Recognition from '@/sections/recognition/Recognition';
import Contact from '@/sections/contact/Contact';

function App() {
  // A link that arrives with a fragment (…/#projects, …/#P2) is resolved by the browser before the
  // page has rendered. Run the fragment navigation again once the target exists and the web font
  // has settled the layout, so the scroll lands on the right row.
  useEffect(() => {
    const { hash } = window.location;
    if (hash.length <= 1) return;
    const go = () => window.location.replace(hash);
    if (document.fonts?.ready) document.fonts.ready.then(go);
    else go();
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-paper"
      >
        Skip to content
      </a>
      <Header />

      <main id="main">
        <FrontPage />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Recognition />
        <Contact />
      </main>

      <Footer />
      <Analytics />
    </>
  );
}

export default App;
