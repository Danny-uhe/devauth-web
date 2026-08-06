import Navbar from '../components/layout/Navbar';
import Features from '../components/home/Features';
import Footer from '../components/layout/Footer';
import TrustedBy from '../components/home/TrustedBy';
import Hero from '../components/home/Hero';
import DeveloperShowcase from '../components/home/DeveloperShowcase/index';

export default function Home() {
  return (
    <div className='min-h-screen bg-[#0A0B14] text-white'>
      <Navbar />
      {/* All sections stacked in normal flow — navbar is sticky z-50 */}
      <main>
        <Hero />
        <TrustedBy />
        <Features />
        <DeveloperShowcase />
      </main>
      <Footer />
    </div>
  );
}
