import { motion } from 'motion/react';
import { Award, Heart, ShieldCheck, Sparkles, Users, BadgeCheck } from 'lucide-react';

const reasons = [
  {
    icon: Award,
    title: 'Certified Beauty Experts',
    description: 'Our team comprises globally trained & certified makeup artists and hair stylists.',
  },
  {
    icon: Sparkles,
    title: 'Premium Cosmetic Brands',
    description: 'We use only 100% genuine, high-end international brands tailored to your skin type.',
  },
  {
    icon: Heart,
    title: 'Personalized Consultation',
    description: 'Every service begins with a thorough consultation to understand exactly what you desire.',
  },
  {
    icon: ShieldCheck,
    title: 'Hygiene & Safety Standards',
    description: 'We follow strict sanitation protocols. Cleanliness and your safety are our top priorities.',
  },
  {
    icon: BadgeCheck,
    title: 'Bridal Specialists',
    description: 'With over 15 years in bridal makeup, we know how to make you picture-perfect.',
  },
  {
    icon: Users,
    title: 'Thousands of Happy Clients',
    description: 'Join our family of over 10,000+ satisfied clients who trust us for their biggest days.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-6">
            Why Choose <span className="text-primary italic">Hair's Inn</span>
          </h2>
          <p className="text-gray-600 leading-relaxed">
            We don't just provide services; we craft experiences. Here is why we are the preferred choice for discerning clients in Ludhiana.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, idx) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group p-8 rounded-2xl border border-gray-100 bg-gray-50/50 hover:bg-white hover:shadow-xl transition-all duration-300 relative overflow-hidden"
              >
                {/* Background accent line on hover */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                
                <div className="w-12 h-12 rounded-lg bg-white shadow-sm flex items-center justify-center text-secondary mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon size={24} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-heading font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                  {reason.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {reason.description}
                </p>
              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  );
}
