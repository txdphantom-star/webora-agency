/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import ParticleField from './components/ParticleField';
import ProcessSection from './components/ProcessSection';
import ProjectsSection from './components/ProjectsSection';
import ServicesSection from './components/ServicesSection';
import WhyChooseSection from './components/WhyChooseSection';
import { SERVICES } from './data/agencyData';

export default function App() {
  const [selectedProjectType, setSelectedProjectType] = useState<string>(SERVICES[0].title);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (serviceTitle: string) => {
    setSelectedProjectType(serviceTitle);
    scrollToSection('contact');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#06050a] text-slate-100 overflow-x-clip">
        <ParticleField />

        <Navbar onStartProject={() => scrollToSection('contact')} />

        <main className="pt-16">
          <Hero
            onExploreServices={() => scrollToSection('services')}
            onStartProject={() => scrollToSection('contact')}
          />
          <AboutSection />
          <ServicesSection onSelectService={handleSelectService} />
          <ProjectsSection />
          <WhyChooseSection />
          <ProcessSection />
          <ContactSection selectedProjectType={selectedProjectType} />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
