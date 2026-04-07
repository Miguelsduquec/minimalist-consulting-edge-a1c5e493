import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const Privacy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="px-4 pb-16 pt-36 sm:px-6 sm:pt-40 lg:px-8 lg:pt-28">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-foreground mb-8">Privacy Policy</h1>
          <div className="prose prose-lg max-w-none prose-invert">
            <p className="text-muted-foreground mb-6">Last updated: January 14, 2025</p>
            
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Information We Collect</h2>
              <p className="text-muted-foreground mb-4">
                When you use our Microsoft Power Platform, Dynamics 365, and Copilot consulting services, we may collect:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Contact information (name, email, phone number)</li>
                <li>Company information and business requirements</li>
                <li>Technical information about your Microsoft environment</li>
                <li>Communication records for project delivery</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">How We Use Your Information</h2>
              <p className="text-muted-foreground mb-4">We use your information to:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Provide Microsoft Power Platform and Dynamics 365 consulting services</li>
                <li>Implement AI Builder and Copilot solutions</li>
                <li>Communicate about project progress and deliverables</li>
                <li>Improve our automation consulting services</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Data Security</h2>
              <p className="text-muted-foreground mb-4">
                We implement appropriate security measures to protect your information, especially when working with 
                sensitive business data in Microsoft environments. All data is handled in compliance with Microsoft's 
                security standards and GDPR requirements.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Contact Us</h2>
              <p className="text-muted-foreground">
                For questions about this privacy policy or our Microsoft consulting services, contact us at:
                <br />
                Email: info@polped.com
                <br />
                Phone: +351 914 394 752
                <br />
                Address: R. Dom Pedro V 70, Lisbon, Portugal
              </p>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Privacy;
