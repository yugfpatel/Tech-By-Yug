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
        title="Tech By Yug — Technology. Built for Business."
        description="Tech By Yug builds AI solutions, custom software, websites, mobile applications and business automation systems."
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
