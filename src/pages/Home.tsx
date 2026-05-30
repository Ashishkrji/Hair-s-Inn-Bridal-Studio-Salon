import Hero from '../components/home/Hero';
import Stats from '../components/home/Stats';
import About from '../components/home/About';
import Services from '../components/home/Services';
import BridalSpecialization from '../components/home/BridalSpecialization';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Gallery from '../components/home/Gallery';
import Testimonials from '../components/home/Testimonials';
import Booking from '../components/home/Booking';
import InstagramSection from '../components/home/InstagramSection';
import { useSectionObserver } from '../hooks/useSectionObserver';

export default function Home() {
  useSectionObserver();
  
  return (
    <div className="w-full">
      <Hero />
      <Stats />
      <About />
      <Services />
      <BridalSpecialization />
      <WhyChooseUs />
      <Gallery />
      <Testimonials />
      <Booking />
      <InstagramSection />
    </div>
  );
}
