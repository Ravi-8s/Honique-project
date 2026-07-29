import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import EditorialMarquee from '../components/EditorialMarquee';
import BrandStory from '../components/BrandStory';
import Featured from '../components/Featured';
import Manifesto from '../components/Manifesto';
import Process from '../components/Process';
import Testimonials from '../components/Testimonials';
import Newsletter from '../components/Newsletter';

const Home = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <main data-testid="home-page">
      <Hero />
      <EditorialMarquee />
      <BrandStory />
      <Featured />
      <Manifesto />
      <Process />
      <Testimonials />
      <Newsletter />
    </main>
  );
};

export default Home;
