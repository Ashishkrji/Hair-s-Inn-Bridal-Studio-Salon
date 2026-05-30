import { motion } from 'motion/react';
import { Star } from 'lucide-react';

const features = [
  'HD Airbrush Makeup',
  'Pre-Bridal Rituals',
  'Custom Hair Styling',
  'Jewellery Setting',
  'Saree & Dupatta Draping',
  'Trial Consultations'
];

export default function BridalSpecialization() {
  return (
    <section id="bridal" className="relative py-24 overflow-hidden bg-primary text-white">
      {/* Background Pattern/Texture overlay */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
      
      <div className="container relative z-10 mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1 relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 mt-8">
                <div className="rounded-lg overflow-hidden shadow-2xl h-[280px]">
                  <img src="https://images.unsplash.com/photo-1595956553066-52467d5ce390?q=80&w=1964&auto=format&fit=crop" alt="Bridal Look 1" className="w-full h-full object-cover" />
                </div>
                <div className="rounded-lg overflow-hidden shadow-2xl h-[200px]">
                  <img src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1974&auto=format&fit=crop" alt="Bridal Details" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="space-y-4">
                <div className="rounded-lg overflow-hidden shadow-2xl h-[200px]">
                  <img src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=2071&auto=format&fit=crop" alt="Hair Styling" className="w-full h-full object-cover" />
                </div>
                <div className="rounded-lg overflow-hidden shadow-2xl h-[320px]">
                  <img src="https://images.unsplash.com/photo-1512496015851-a98fb38ba79e?q=80&w=1974&auto=format&fit=crop" alt="Bridal Look 2" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
            
            {/* Experience badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white text-primary p-6 rounded-full shadow-2xl flex flex-col items-center justify-center w-32 h-32 z-10 border-4 border-secondary/20">
              <span className="text-3xl font-bold font-heading">15+</span>
              <span className="text-xs text-center font-medium leading-tight">Years<br/>Mastery</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <div className="flex items-center gap-2 mb-4">
              <Star className="text-secondary" size={20} fill="currentColor" />
              <span className="text-secondary font-medium tracking-widest uppercase text-sm">The Bridal Studio</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 text-white">
              Your Dream <span className="text-secondary italic font-light">Bridal Look</span> Starts Here
            </h2>
            
            <p className="text-gray-200 mb-8 leading-relaxed text-lg font-light">
              We understand that your wedding day is the most important day of your life. Our master makeup artists specialize in crafting flawless, long-lasting bridal looks that capture your unique essence while looking stunning both in person and on camera.
            </p>

            <div className="bg-white/10 p-6 rounded-xl border border-white/20 backdrop-blur-sm mb-10">
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-2">
                {features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-secondary"></div>
                    <span className="font-medium text-white">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a 
              href="#book" 
              className="inline-block px-8 py-4 bg-secondary text-primary font-bold rounded-md shadow-lg shadow-secondary/30 hover:bg-white transition-all transform hover:-translate-y-1"
            >
              Schedule Bridal Consultation
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
