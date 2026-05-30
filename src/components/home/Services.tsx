import { motion } from 'motion/react';
import { Camera, Scissors, Droplets, Sparkles, Smile } from 'lucide-react';

const services = [
  {
    icon: Camera,
    title: 'Bridal Services',
    description: 'HD Bridal Makeup, Airbrush Makeup, Engagement & Party Looks custom-tailored for your big day.',
    price: 'Packages Available',
  },
  {
    icon: Scissors,
    title: 'Hair Services',
    description: 'Precision Cuts, Advanced Styling, Color, Spa, Smoothening & Keratin Treatments.',
    price: 'Starts at ₹999',
  },
  {
    icon: Droplets,
    title: 'Skin Services',
    description: 'Luxury Facials, Cleanups, De-Tan, and Skin Polishing for a radiant, youthful glow.',
    price: 'Starts at ₹1,499',
  },
  {
    icon: Sparkles,
    title: 'Nail Services',
    description: 'Acrylic/Gel Extensions, Intricate Nail Art, and Gel Polish by expert technicians.',
    price: 'Starts at ₹799',
  },
  {
    icon: Smile,
    title: 'Classic Beauty',
    description: 'Painless Threading, Body Waxing, Bleach, Manicures, and Pedicure spa rituals.',
    price: 'Standard Pricing',
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-accent/30 relative">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-medium tracking-widest uppercase text-sm mb-2 block">Our Expertise</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-6">
            Luxury Treatments & <span className="text-primary italic">Services</span>
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Every service at Hair's Inn is an experience. We combine artistry with premium products to deliver exceptional results tailored uniquely to you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          {services.map((service, index) => {
            const Icon = service.icon;
            // Center the last card if on a wide screen and it's the 5th item
            const isLastOdd = index === services.length - 1 && services.length % 2 !== 0;
            
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-transparent hover:border-primary/10 group ${isLastOdd ? 'lg:col-start-2' : ''}`}
              >
                <div className="w-14 h-14 rounded-full bg-accent/50 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <Icon size={28} strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-heading font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-6 text-sm leading-relaxed min-h-[60px]">
                  {service.description}
                </p>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <span className="font-semibold text-secondary text-sm uppercase tracking-wide">
                    {service.price}
                  </span>
                  <a href="#book" className="text-primary font-medium text-sm hover:text-primary-dark transition-colors flex items-center gap-1 group-hover:gap-2">
                    Book Now <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                  </a>
                </div>
              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  );
}
