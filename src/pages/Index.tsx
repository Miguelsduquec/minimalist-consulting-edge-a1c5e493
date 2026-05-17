import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import SEOHead from '@/components/SEOHead';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import UseCases from '@/components/UseCases';
import About from '@/components/About';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import { CONTACT_HASH, scrollToContactSection } from '@/utils/contact';

const BlogSection = lazy(() => import('@/components/BlogSection'));

const Index = () => {
  const location = useLocation();
  const [shouldLoadBlogSection, setShouldLoadBlogSection] = useState(false);
  const blogSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (location.hash === CONTACT_HASH) {
      setShouldLoadBlogSection(true);
    }
  }, [location.hash]);

  useEffect(() => {
    const target = blogSectionRef.current;

    if (!target || shouldLoadBlogSection) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadBlogSection(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: '600px 0px',
      },
    );

    observer.observe(target);

    return () => observer.disconnect();
  }, [shouldLoadBlogSection]);

  useEffect(() => {
    if (location.hash !== CONTACT_HASH || !shouldLoadBlogSection) {
      return;
    }

    const timer = window.setTimeout(() => {
      scrollToContactSection('auto');
    }, 120);

    return () => window.clearTimeout(timer);
  }, [location.hash, shouldLoadBlogSection]);

  return (
    <div className="min-h-screen bg-background">
      <SEOHead />
      <Navbar />
      <Hero />
      <Services />
      <UseCases />
      <About />
      <section ref={blogSectionRef} className="min-h-[12rem]">
        {shouldLoadBlogSection ? (
          <Suspense
            fallback={<section className="bg-secondary/30 px-4 py-16 sm:px-6 sm:py-28 lg:px-8" />}
          >
            <BlogSection />
          </Suspense>
        ) : (
          <section className="bg-secondary/30 px-4 py-16 sm:px-6 sm:py-28 lg:px-8" />
        )}
      </section>
      <CTA />
      <Footer />
    </div>
  );
};

export default Index;
