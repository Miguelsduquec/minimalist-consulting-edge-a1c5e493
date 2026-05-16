import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEOHead from '@/components/SEOHead';
import CTA from '@/components/CTA';

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Contact Polped | Microsoft Dynamics 365 & Automation Consulting"
        description="Contact Polped to discuss Microsoft Dynamics 365, Power Platform, Power Automate and intelligent automation projects."
        url="https://www.polped.com/contact"
        canonicalUrl="https://www.polped.com/contact"
      />
      <Navbar />
      <main className="pt-24 sm:pt-28">
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
