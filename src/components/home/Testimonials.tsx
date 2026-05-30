import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Priya Sharma",
    date: "March 2024",
    text: "Getting my bridal makeup done at Hair's Inn was the best decision. The HD makeup was flawless and stayed perfect throughout the ceremony. The team is incredibly professional and made me feel like royalty.",
    rating: 5,
    service: "Bridal HD Makeup"
  },
  {
    name: "Simran Kaur",
    date: "January 2024",
    text: "I've been a regular for haircuts and color for 3 years now. Their expertise in hair color is unmatched in Ludhiana. The staff is polite, hygiene is top-notch, and the vibe is purely luxurious.",
    rating: 5,
    service: "Hair Spa & Color"
  },
  {
    name: "Neha Gupta",
    date: "December 2023",
    text: "Booked them for my sister's engagement makeup. They delivered exactly what we asked for—a subtle, glowing look. The airbrush finish was stunning. Highly recommend to anyone looking for premium service.",
    rating: 5,
    service: "Engagement Airbrush Makeup"
  }
];

export default function Testimonials() {
  return (
    <section id="reviews" className="py-24 bg-white relative overflow-hidden">
      
      {/* Decorative large quote mark in background */}
      <div className="absolute top-10 left-10 text-accent opacity-30 select-none">
        <Quote size={200} />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="text-primary font-medium tracking-widest uppercase text-sm mb-2 block">Client Diaries</span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-4">
              Words of <span className="text-primary italic">Love</span>
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Don't just take our word for it. Read what our 3,486+ happy clients have to say about their experience at Ludhiana's finest salon.
            </p>
          </div>
          <div className="flex items-center gap-4 bg-accent/30 p-4 rounded-lg border border-accent">
            <div className="flex text-secondary">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
              ))}
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-gray-900 leading-none">4.9 / 5.0</span>
              <span className="text-xs text-gray-500">Based on Google Reviews</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white p-8 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col h-full"
            >
              <div className="flex text-secondary mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                ))}
              </div>
              <p className="text-gray-600 mb-6 italic flex-grow">"{review.text}"</p>
              <div className="border-t border-gray-100 pt-4 mt-auto">
                <p className="font-heading font-bold text-gray-900">{review.name}</p>
                <div className="flex justify-between items-center mt-1">
                  <span className="text-xs text-primary font-medium">{review.service}</span>
                  <span className="text-xs text-gray-400">{review.date}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
