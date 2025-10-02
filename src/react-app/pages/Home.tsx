import Header from '@/react-app/components/Header';
import Hero from '@/react-app/components/Hero';
import Services from '@/react-app/components/Services';
import Cases from '@/react-app/components/Cases';
import ContactForm from '@/react-app/components/ContactForm';
import Footer from '@/react-app/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Services />
      <Cases />
      <ContactForm />
      <Footer />
    </div>
  );
}
