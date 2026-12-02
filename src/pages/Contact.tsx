import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEOHead from '@/components/SEOHead';
import CTA from '@/components/CTA';
import { useCopy } from '@/i18n';

const copy = {
  en: {
    title: 'Contact Polped | Microsoft Dynamics 365 & Automation Consulting',
    description:
      'Contact Polped to discuss Microsoft Dynamics 365, Power Platform, Power Automate and intelligent automation projects.',
  },
  pt: {
    title: 'Contactar a Polped | Consultoria Microsoft Dynamics 365 e Automação',
    description:
      'Fale com a Polped sobre projetos de Microsoft Dynamics 365, Power Platform, Power Automate e automação inteligente.',
  },
};

const Contact = () => {
  const t = useCopy(copy);
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title={t.title}
        description={t.description}
        path="/contact"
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
