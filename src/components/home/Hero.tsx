import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section id="home" className="relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1595476108010-b4d1f10d5e43?q=80&w=2600&auto=format&fit=crop")',
          backgroundPosition: 'center 20%' 
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6 lg:px-8 pt-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block py-1 px-3 border border-secondary/50 rounded-full text-secondary text-xs uppercase tracking-[0.2em] font-semibold mb-6 backdrop-blur-sm bg-black/20">
              Ludhiana's Premium Beauty Destination
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold tracking-tight text-white leading-[1.1] mb-6">
              Transforming <br className="hidden md:block"/> Beauty Into <span className="text-secondary italic font-light">Elegance</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-10 font-light max-w-2xl leading-relaxed">
              Experience the pinnacle of luxury bridal makeup, sophisticated hair styling, and personalized beauty services tailored to make you shine on your most important days.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-12"
          >
            <a 
              href="#book"
              className="px-8 py-4 bg-primary text-white font-semibold rounded-md shadow-lg shadow-primary/30 hover:bg-primary-dark transition-all transform hover:-translate-y-1 w-full sm:w-auto text-center"
            >
              Book Appointment
            </a>
            <a 
              href="#services"
              className="px-8 py-4 bg-white/10 text-white font-semibold rounded-md backdrop-blur-md border border-white/20 hover:bg-white inset hover:text-primary transition-all w-full sm:w-auto text-center"
            >
              View Services
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex items-center gap-8"
          >
            <div className="flex items-center gap-2">
              <div className="flex text-secondary">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-white text-sm font-medium">4.9 ★ Rating</span>
            </div>
            <div className="h-4 w-px bg-white/30 hidden sm:block"></div>
            <div className="text-white text-sm font-medium hidden sm:block">
              Premium Bridal Specialists
            </div>
            <div className="h-4 w-px bg-white/30 hidden sm:block"></div>
            <div className="text-white text-sm font-medium hidden sm:block">
              3,486+ Happy Clients
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
