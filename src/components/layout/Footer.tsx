import { MapPin, Phone, Instagram, ArrowUp, Clock } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#111] text-white pt-20 pb-10 border-t border-gray-800">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Col */}
          <div className="space-y-6">
            <div>
                <h3 className="font-heading text-2xl font-bold tracking-tight text-white mb-1">
                Hair's Inn
                </h3>
                <p className="text-xs tracking-[0.2em] uppercase font-medium text-gray-400">
                Bridal Studio & Salon
                </p>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Transforming beauty into elegance. Ludhiana's premium destination for luxury bridal makeup, hair styling, and personalized beauty services for over 15 years.
            </p>
            <div className="flex space-x-4">
              <a href="https://instagram.com/hairs_inn_salon_ludhiana" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-all">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="font-heading text-xl font-semibold">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Services', 'Bridal Gallery', 'Testimonials', 'Book Appointment'].map((link, idx) => (
                <li key={idx}>
                  <a href={`/#${link.toLowerCase().replace(' ', '-')}`} className="text-gray-400 hover:text-secondary transition-colors text-sm flex items-center group">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-700 mr-2 group-hover:bg-secondary transition-colors"></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="font-heading text-xl font-semibold">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start text-gray-400">
                <MapPin size={18} className="mr-3 text-secondary flex-shrink-0 mt-0.5" />
                <span className="text-sm leading-relaxed">Deep Hospital Rd, near Tikona Park, Model Town Extension, Model Town, Ludhiana, Punjab 141002</span>
              </li>
              <li className="flex items-center text-gray-400">
                <Phone size={18} className="mr-3 text-secondary flex-shrink-0" />
                <a href="tel:09779017776" className="text-sm hover:text-white transition-colors">097790 17776</a>
              </li>
              <li className="flex items-start text-gray-400">
                <Clock size={18} className="mr-3 text-secondary flex-shrink-0 mt-0.5" />
                <div className="flex flex-col text-sm">
                  <span>Open All Days</span>
                  <span>10:00 AM – 8:00 PM</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Map Embed */}
          <div className="space-y-6 flex flex-col">
            <h4 className="font-heading text-xl font-semibold">Location</h4>
            <div className="w-full h-40 rounded-lg overflow-hidden bg-gray-800">
              <iframe
                title="Salon Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3424.364234033108!2d75.82772597558661!3d30.87642647451493!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391a824db21e053d%3A0x6bba847c1b489a24!2sHair&#39;s%20Inn%20Bridal%20Studio%20%26%20Salon!5e0!3m2!1sen!2sus!4v1715000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
            <a 
              href="https://maps.app.goo.gl/gtutKfEnxBFdiRfx8" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm text-secondary hover:text-white transition-colors uppercase tracking-wider font-semibold inline-block"
            >
              Get Directions &rarr;
            </a>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Hair's Inn Bridal Studio & Salon. All rights reserved.
          </p>
          <div className="flex items-center space-x-6">
            <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Terms & Conditions</a>
            <button 
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-white hover:bg-secondary transition-all ml-4"
              aria-label="Back to top"
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
