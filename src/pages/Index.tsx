import { useEffect, useRef } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import PaymentMethods from '@/components/sections/PaymentMethods';
import CoverageMap from '@/components/sections/CoverageMap';
import HomeCTA from '@/components/sections/HomeCTA';

const Index = () => {
  const flowRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = flowRef.current?.querySelectorAll(':scope > section');
    if (!sections || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main ref={flowRef} className="home-flow">
        <Hero />
        <PaymentMethods />
        <CoverageMap />
        <HomeCTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
