'use client';

import React from 'react';
import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/sections/HeroSection';
import ServicesSection from '@/sections/ServicesSection';
import HowItWorks from '@/sections/HowItWorks';
import WhyChooseUs from '@/sections/WhyChooseUs';
import GatewaySection from '@/sections/GatewaySection';
import VideoTestimonial from '@/sections/VideoTestimonial';
import ClientsTrust from '@/sections/ClientsTrust';
import IndustryTrust from '@/sections/IndustryTrust';
import BelieveSection from '@/sections/BelieveSection';
import FaqSection from '@/sections/FaqSection';
import ContactSection from '@/sections/ContactSection';
import Footer from '@/components/Footer';

export default function HomePage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;
  
  return (
    <>
      <Navbar />

      <HeroSection />

      <ServicesSection />

      <HowItWorks />

      <WhyChooseUs />

      <GatewaySection />

      <VideoTestimonial />

      <ClientsTrust />

      <IndustryTrust />

      <BelieveSection />

      <FaqSection />

      <ContactSection />

      <Footer />
    </>
  );
}