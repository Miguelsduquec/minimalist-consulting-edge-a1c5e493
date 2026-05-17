import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const Terms = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="px-4 pb-16 pt-36 sm:px-6 sm:pt-40 lg:px-8 lg:pt-28">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-foreground mb-8">Terms of Service</h1>
          <div className="prose prose-lg max-w-none prose-invert">
            <p className="text-muted-foreground mb-6">Last updated: January 14, 2025</p>
            
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Microsoft Power Platform Consulting Services</h2>
              <p className="text-muted-foreground mb-4">
                POLPED provides specialized consulting services for Microsoft Power Platform, Dynamics 365, 
                Copilot integration, and AI Builder solutions. Our services include:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Power Apps development and customization</li>
                <li>Power Automate workflow implementation</li>
                <li>Dynamics 365 setup and configuration</li>
                <li>Microsoft Copilot integration services</li>
                <li>AI Builder solution development</li>
                <li>Business process automation consulting</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Service Delivery</h2>
              <p className="text-muted-foreground mb-4">
                All Microsoft consulting projects are delivered according to agreed specifications and timelines. 
                We maintain Microsoft certification standards and follow best practices for Power Platform implementations.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Pricing and Payment</h2>
              <p className="text-muted-foreground mb-4">
                Each engagement is scoped independently according to the client context, delivery requirements, and project complexity.
                Commercial terms, pricing structure, and payment milestones are defined case by case in the relevant proposal or statement of work.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Intellectual Property</h2>
              <p className="text-muted-foreground mb-4">
                Custom Power Platform solutions developed for clients remain the property of the client. 
                We retain rights to our methodologies and general Microsoft consulting expertise.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Contact Information</h2>
              <p className="text-muted-foreground">
                For questions about these terms or our Microsoft consulting services:
                <br />
                POLPED - Miguel Duque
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

export default Terms;
