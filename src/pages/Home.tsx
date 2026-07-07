import Navbar from '../components/layout/Navbar';
import Features from '../components/home/Features';
// import DeveloperSection from '../components/home/DeveloperSection';
import Footer from '../components/layout/Footer';
import TrustedBy from '../components/home/TrustedBy';
import Hero from '../components/home/Hero';
import DeveloperShowcase from '../components/home/DeveloperShowcase/index';
export default function Home() {
  return (
    <main className='min-h-screen  bg-[#0A0B14] text-white'>
      <Navbar />
      <Hero />
       <TrustedBy />
      <Features />
      <DeveloperShowcase />
      <Footer /> 
    </main>
  );
}
