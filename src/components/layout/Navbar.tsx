import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, PhoneCall } from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const navLinks = [
  { name: 'Home', href: '/#home' },
  { name: 'About', href: '/#about' },
  { name: 'Services', href: '/#services' },
  { name: 'Bridal Makeup', href: '/#bridal' },
  { name: 'Gallery', href: '/#gallery' },
  { name: 'Reviews', href: '/#reviews' },
  { name: 'Contact', href: '/#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle smooth scrolling for hash links
  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
        window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    }
  }, [location]);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent',
        isScrolled
          ? 'bg-white/90 backdrop-blur-md shadow-sm py-4 border-gray-100'
          : 'bg-transparent py-6'
      )}
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          <Link to="/" className="flex flex-col items-start z-50 relative group">
            <span className={cn(
                "font-heading text-2xl md:text-3xl font-bold tracking-tight transition-colors duration-300",
                isScrolled ? "text-primary" : "text-white group-hover:text-gold"
            )}>
              Hair's Inn
            </span>
            <span className={cn(
                "text-xs md:text-sm tracking-[0.2em] uppercase font-medium mt-0.5",
                isScrolled ? "text-gray-500" : "text-white/80"
            )}>
              Bridal Studio & Salon
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={cn(
                  'text-sm font-medium transition-colors hover:text-secondary',
                  isScrolled ? 'text-gray-800' : 'text-white'
                )}
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center space-x-6">
             <a href="tel:09779017776" className="flex items-center gap-2 group">
                 <div className={cn("p-2 rounded-full transition-colors", isScrolled ? "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white" : "bg-white/20 text-white backdrop-blur-sm group-hover:bg-white/30")}>
                     <PhoneCall size={16} />
                 </div>
                 <div className="flex flex-col">
                     <span className={cn("text-[10px] uppercase tracking-wider font-semibold", isScrolled ? "text-gray-500" : "text-white/70")}>Call Us Now</span>
                     <span className={cn("text-sm font-semibold tracking-wide", isScrolled ? "text-gray-900" : "text-white")}>097790 17776</span>
                 </div>
             </a>
            <a
              href="/#book"
              className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-md font-semibold text-sm transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Book Appointment
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className={cn("lg:hidden relative z-50 p-2", isScrolled || isMobileMenuOpen ? "text-gray-900" : "text-white")}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-0 left-0 w-full h-screen bg-white z-40 flex flex-col pt-24 px-6 pb-6 overflow-y-auto"
          >
            <nav className="flex flex-col space-y-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-2xl font-heading text-gray-900 hover:text-primary transition-colors border-b border-gray-100 pb-4"
                >
                  {link.name}
                </a>
              ))}
            </nav>
            <div className="mt-8 flex flex-col space-y-4">
              <a
                href="tel:09779017776"
                className="flex items-center justify-center gap-3 bg-gray-100 text-gray-900 px-6 py-4 rounded-md font-semibold text-lg"
              >
                <PhoneCall size={20} />
                097790 17776
              </a>
              <a
                href="/#book"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center bg-primary text-white px-6 py-4 rounded-md font-semibold text-lg"
              >
                Book Appointment
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
