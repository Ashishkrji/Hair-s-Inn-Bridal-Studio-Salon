import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Calendar, Clock, MapPin, Send } from 'lucide-react';
import { motion } from 'motion/react';

type BookingFormData = {
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  time: string;
  message: string;
};

export default function Booking() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<BookingFormData>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log("Booking Request:", data);
    setIsSubmitting(false);
    setIsSuccess(true);
    reset();
    
    // Hide success message after 5 seconds
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <section id="book" className="py-24 bg-accent/20">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 flex flex-col lg:flex-row">
          
          {/* Info Side */}
          <div className="lg:w-5/12 bg-primary text-white p-10 md:p-14 flex flex-col relative overflow-hidden">
             <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
            
            <div className="relative z-10 flex-grow">
              <h3 className="font-heading text-3xl md:text-4xl font-bold mb-4">Book Your <span className="italic text-secondary">Session</span></h3>
              <p className="text-white/80 font-light mb-10 text-lg leading-relaxed">
                Schedule your appointment for premium bridal makeup or luxury salon services. Walk-ins are welcome, but appointments are highly recommended to ensure zero wait time.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <MapPin className="text-secondary" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Visit Us</h4>
                    <p className="text-white/70 text-sm leading-relaxed">Deep Hospital Rd, near Tikona Park,<br/>Model Town Ext, Ludhiana, 141002</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <Clock className="text-secondary" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Working Hours</h4>
                    <p className="text-white/70 text-sm leading-relaxed">Monday - Sunday<br/>10:00 AM – 8:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
            
          </div>

          {/* Form Side */}
          <div className="lg:w-7/12 p-10 md:p-14 relative">
            <h3 className="text-2xl font-heading font-bold text-gray-900 mb-8">Appointment Details</h3>
            
            {isSuccess ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-50 border border-green-200 text-green-800 p-8 rounded-xl flex flex-col items-center text-center h-full justify-center min-h-[300px]"
              >
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                   <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <h4 className="text-2xl font-bold font-heading mb-2">Request Sent Successfully!</h4>
                <p className="text-green-700">Our team will call you shortly on your provided number to confirm the appointment.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                    <input 
                      {...register("name", { required: "Name is required" })}
                      className="w-full px-4 py-3 rounded-md bg-gray-50 border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                      placeholder="Jane Doe"
                    />
                    {errors.name && <span className="text-red-500 text-xs mt-1 block">{errors.name.message}</span>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                    <input 
                      {...register("phone", { required: "Phone is required", pattern: { value: /^[0-9+\s-]{10,}$/, message: "Invalid phone number" } })}
                      className="w-full px-4 py-3 rounded-md bg-gray-50 border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                      placeholder="+91 98765 43210"
                    />
                    {errors.phone && <span className="text-red-500 text-xs mt-1 block">{errors.phone.message}</span>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                    <input 
                      {...register("email", { pattern: { value: /^\S+@\S+$/i, message: "Invalid email" } })}
                      className="w-full px-4 py-3 rounded-md bg-gray-50 border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                      placeholder="jane@example.com"
                    />
                    {errors.email && <span className="text-red-500 text-xs mt-1 block">{errors.email.message}</span>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Select Service *</label>
                    <select 
                      {...register("service", { required: "Please select a service" })}
                      className="w-full px-4 py-3 rounded-md bg-gray-50 border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors appearance-none"
                    >
                      <option value="">Choose a service...</option>
                      <option value="bridal-makeup">Bridal Makeup</option>
                      <option value="party-makeup">Party/Engagement Makeup</option>
                      <option value="hair-styling">Hair Styling & Care</option>
                      <option value="skin-treatment">Skin Treatment</option>
                      <option value="other">Other Salon Services</option>
                    </select>
                    {errors.service && <span className="text-red-500 text-xs mt-1 block">{errors.service.message}</span>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Date</label>
                    <div className="relative">
                      <input 
                        type="date"
                        {...register("date")}
                        className="w-full px-4 py-3 rounded-md bg-gray-50 border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Time</label>
                     <div className="relative">
                        <select 
                          {...register("time")}
                          className="w-full px-4 py-3 rounded-md bg-gray-50 border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors appearance-none"
                        >
                          <option value="">Any Time</option>
                          <option value="morning">Morning (10AM - 1PM)</option>
                          <option value="afternoon">Afternoon (1PM - 4PM)</option>
                          <option value="evening">Evening (4PM - 8PM)</option>
                        </select>
                     </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Additional Note (Optional)</label>
                  <textarea 
                    {...register("message")}
                    rows={4}
                    className="w-full px-4 py-3 rounded-md bg-gray-50 border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors resize-none"
                    placeholder="Tell us about your specific requirements..."
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-white py-4 rounded-md font-semibold text-lg shadow-lg hover:bg-primary-dark transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {isSubmitting ? (
                    'Sending Request...'
                  ) : (
                    <>
                      Book Appointment <Send size={18} />
                    </>
                  )}
                </button>
              </form>
            )}

          </div>
        </div>
      </div>
    </section>
  );
}
