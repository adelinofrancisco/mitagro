import React from 'react';
import { useNavigate } from 'react-router-dom';
import Hero from '../components/Hero';
import ConnectedSection from '../components/ConnectedSection';
import StoriesSection from '../components/StoriesSection';
import CtaSplit from '../components/CtaSplit';
import PartnersSection from '../components/PartnersSection';

export default function HomePage() {
  const navigate = useNavigate();

  const handleNavigate = (target) => {
    navigate(`/${target === 'inicio' ? '' : target}`);
  };

  return (
    <div>
      <Hero onNavigate={handleNavigate} />
      <ConnectedSection onNavigate={handleNavigate} />
      <StoriesSection onNavigate={handleNavigate} />
      <PartnersSection />
      <CtaSplit />
    </div>
  );
}
