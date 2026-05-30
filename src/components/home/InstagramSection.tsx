import { motion } from 'motion/react';
import { Instagram } from 'lucide-react';

const instagramPosts = [
  "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=2069&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1596704017254-9b121068fb31?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1521590832167-7bfc17484d8d?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1974&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=2071&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1512496015851-a98fb38ba79e?q=80&w=1974&auto=format&fit=crop"
];

export default function InstagramSection() {
  return (
    <section className="py-24 bg-white border-t border-gray-100 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 mb-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <span className="text-primary font-medium tracking-widest uppercase text-sm mb-2 block">@hairs_inn_salon_ludhiana</span>
          <h2 className="text-4xl font-heading font-bold text-gray-900">
            Follow Our <span className="text-primary italic">Beauty Journey</span>
          </h2>
        </div>
        <a 
          href="https://instagram.com/hairs_inn_salon_ludhiana" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 border-2 border-gray-900 text-gray-900 font-semibold rounded-full hover:bg-gray-900 hover:text-white transition-colors"
        >
          <Instagram size={20} />
          Follow on Instagram
        </a>
      </div>

      <div className="w-full relative">
        <div className="flex gap-4 px-4 overflow-x-auto pb-8 snap-x snap-mandatory hide-scrollbar">
          {instagramPosts.map((post, idx) => (
             <motion.a
                key={idx}
                href="https://instagram.com/hairs_inn_salon_ludhiana"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative flex-none w-64 md:w-80 aspect-square rounded-2xl overflow-hidden group snap-center"
             >
                <img src={post} alt="Instagram Post" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                   <Instagram className="text-white w-12 h-12" />
                </div>
             </motion.a>
          ))}
        </div>
        <style>{`
          .hide-scrollbar::-webkit-scrollbar {
            display: none;
          }
          .hide-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}</style>
      </div>
    </section>
  );
}
