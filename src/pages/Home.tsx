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
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [hash]);

  return (
    <>
      <SEO
        title="Tech By Yug | AI Automation, Web & Software Agency in Surat"
        description="Tech By Yug is an AI automation, software development, and web development agency in Surat, Gujarat. Projects delivered within a week with lifetime support."
        path="/"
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
