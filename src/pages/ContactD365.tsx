import React from 'react';
import { CalendarCheck2, FileText } from 'lucide-react';
import DynamicsLandingPage from '@/components/DynamicsLandingPage';

const ContactD365 = () => (
  <DynamicsLandingPage
    pageUrl="https://www.polped.com/contact-d365"
    title="Get a Turnkey Quote"
    seoTitle="Get a Turnkey Quote | POLPED"
    description="Ready to start your project? Fill out our form for a proposal for Microsoft Dynamics 365, Power Platform, and automation delivery."
    keywords="get a turnkey quote, dynamics 365 proposal, microsoft project quote, power platform quote, automation proposal"
    eyebrow="Get a Turnkey Quote"
    headline="Ready to start your project?"
    subheadline="Fill out our form for a proposal."
    intro="Use this route when you already know you need a Dynamics 365, Power Platform, or automation partner and want to move into scoping, timelines, and delivery approach quickly."
    primaryCtaLabel="Open contact form"
    secondaryCtaLabel="See turnkey projects"
    secondaryCtaHref="/turnkey-pp"
    secondaryCtaIcon={FileText}
    highlights={[
      'Focused route for proposal-driven Dynamics and Microsoft platform work',
      'Useful for implementation, migration, integration, and support requests',
      'Designed to shorten the path from initial brief to scoped next steps',
    ]}
    sectionTitle="A cleaner path to project scoping"
    bodyParagraphs={[
      'This page gives your ads a dedicated conversion destination instead of sending qualified visitors to a broader general page. The goal is to align intent, reduce friction, and make the next step obvious.',
      'It works especially well for people looking for a quote, partner evaluation, or a clear proposal for a Dynamics 365-centered initiative.',
    ]}
    detailTitle="What prospects can expect"
    detailItems={[
      'Discussion of project goals, operating context, and timeline expectations',
      'Initial view on solution direction, delivery shape, and major dependencies',
      'Proposal-oriented next step rather than a generic information request',
      'Path into implementation, migration, integration, or support engagement',
    ]}
    serviceName="Get a Turnkey Quote"
    serviceType="Dynamics 365 and Microsoft platform proposal inquiry"
    detailIcon={CalendarCheck2}
  />
);

export default ContactD365;
