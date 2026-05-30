import { motion } from 'motion/react';
import { Sparkles, CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Image Composition */}
            <div className="relative aspect-[3/4] w-4/5 rounded-t-full overflow-hidden border-8 border-accent">
              <img 
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1974&auto=format&fit=crop" 
                alt="Salon Interior" 
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="absolute bottom-10 right-0 w-2/3 aspect-square rounded-full overflow-hidden border-8 border-white shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1521590832167-7bfc17484d8d?q=80&w=2070&auto=format&fit=crop" 
                alt="Bridal Makeup Profile" 
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="text-secondary" size={20} />
              <span className="text-primary font-medium tracking-widest uppercase text-sm">Our Story</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-6 leading-tight">
              A Legacy of <span className="text-primary italic">Flawless Beauty</span> & Craftsmanship
            </h2>
            
            <p className="text-gray-600 mb-6 leading-relaxed">
              At Hair's Inn Bridal Studio & Salon, we believe that true beauty lies in the details. For over 15 years, we have been Ludhiana's most trusted sanctuary for brides and beauty enthusiasts alike.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Our passion is driven by the desire to elevate your natural elegance. From luxurious bridal transformations using premium global products to personalized skin and hair care, our elite team of experts ensures you receive nothing less than perfection in a hygienic, relaxing environment.
            </p>
            
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
              {[
                'Expert Bridal Specialists',
                'Premium Global Products',
                'Strict Hygiene Protocols',
                'Personalized Consultations'
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="text-secondary mt-1 flex-shrink-0" size={20} />
                  <span className="text-gray-800 font-medium">{item}</span>
                </li>
              ))}
            </ul>

            <a 
              href="#services" 
              className="inline-flex items-center gap-2 text-primary font-semibold border-b-2 border-primary pb-1 hover:text-secondary hover:border-secondary transition-colors"
            >
              Discover Our Expertise
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
