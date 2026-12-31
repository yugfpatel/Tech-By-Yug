import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../sections/Hero';
import Services from '../sections/Services';
import WhyUs from '../sections/WhyUs';
import Projects from '../sections/Projects';
import Process from '../sections/Process';
import About from '../sections/About';
import Contact from '../sections/Contact';
import { SEO } from '../components/SEO';

const Home = () => {
  const { hash, pathname } = useLocation();
  const isContactRoute = pathname === '/contact';

  useEffect(() => {
    const targetId = isContactRoute ? 'contact' : hash ? hash.slice(1) : '';
    if (targetId) {
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [hash, isContactRoute]);

  return (
    <>
      <SEO
        title={
          isContactRoute
            ? 'Contact Tech By Yug | Start a Project'
            : 'Tech By Yug | AI Automation, Web & Software Agency in Surat'
        }
        description="Tech By Yug is an AI automation, software development, and web development agency in Surat, Gujarat. Projects delivered within a week with lifetime support."
        path={isContactRoute ? '/contact' : '/'}
      />
      <Hero />
      <Services />
      <WhyUs />
      <Projects />
      <Process />
      <About />
      <Contact />
    </>
  );
};

export default Home;
