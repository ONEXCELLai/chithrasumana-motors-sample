// app/contact/page.tsx
"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Form submit වෙන එක simulate කරන function එක
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // තත්පර 1.5කට පස්සේ success message එක පෙන්නනවා
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // තවත් තත්පර 4කින් ආපහු form එක reset කරනවා
      setTimeout(() => {
        setIsSubmitted(false);
      }, 4000);
    }, 1500);
  };

  return (
    <div className="pt-32 pb-24 bg-brand-black min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="text-brand-gold tracking-[0.2em] uppercase text-xs mb-2 font-semibold"
          >
            Reach Out
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif"
          >
            Private Inquiries
          </motion.h1>
          <div className="w-16 h-1 bg-brand-gold mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20">
          
          {/* Left Column: Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}
            className="lg:col-span-1 space-y-12"
          >
            <div>
              <h4 className="font-serif text-xl mb-4 text-brand-gold flex items-center gap-3">
                <i className="fa-solid fa-location-dot"></i> The Showroom
              </h4>
              <p className="text-gray-400 font-light leading-relaxed pl-7">
                No. 508/10,<br />
                Thalangama North,<br />
                Thalahena, Malabe.
              </p>
            </div>
            
            <div>
              <h4 className="font-serif text-xl mb-4 text-brand-gold flex items-center gap-3">
                <i className="fa-solid fa-phone"></i> Direct Lines
              </h4>
              <p className="text-gray-400 font-light leading-relaxed pl-7">
                Office: 077 742 0421<br />
                Mobile: 077 755 9696<br />
                <span className="text-sm mt-2 block text-gray-500">chithrasumanamotors@gmail.com</span>
              </p>
            </div>
            
            <div>
              <h4 className="font-serif text-xl mb-4 text-brand-gold flex items-center gap-3">
                <i className="fa-solid fa-clock"></i> Hours of Operation
              </h4>
              <p className="text-gray-400 font-light leading-relaxed pl-7">
                Monday – Saturday: 9:00 AM – 6:00 PM<br />
                Sunday: Closed
              </p>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 bg-brand-dark p-8 md:p-10 border border-gray-900 rounded-sm relative overflow-hidden"
          >
            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 flex flex-col items-center justify-center bg-brand-dark z-10 text-center px-6"
              >
                <div className="w-16 h-16 rounded-full bg-green-900/30 flex items-center justify-center border border-green-800 mb-6">
                  <i className="fa-solid fa-check text-2xl text-green-500"></i>
                </div>
                <h3 className="text-2xl font-serif text-brand-light mb-2">Inquiry Sent Successfully</h3>
                <p className="text-gray-400 font-light">Thank you for reaching out. Our team will contact you shortly.</p>
              </motion.div>
            ) : null}

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="relative group">
                  <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-2">First Name</label>
                  <input type="text" required className="w-full bg-transparent border-b border-gray-700 text-brand-light py-2 focus:outline-none focus:border-brand-gold transition-colors" placeholder="John" />
                </div>
                <div className="relative group">
                  <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-2">Last Name</label>
                  <input type="text" required className="w-full bg-transparent border-b border-gray-700 text-brand-light py-2 focus:outline-none focus:border-brand-gold transition-colors" placeholder="Doe" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="relative group">
                  <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-2">Email Address</label>
                  <input type="email" required className="w-full bg-transparent border-b border-gray-700 text-brand-light py-2 focus:outline-none focus:border-brand-gold transition-colors" placeholder="john@example.com" />
                </div>
                <div className="relative group">
                  <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-2">Phone Number</label>
                  <input type="tel" required className="w-full bg-transparent border-b border-gray-700 text-brand-light py-2 focus:outline-none focus:border-brand-gold transition-colors" placeholder="+94 77 000 0000" />
                </div>
              </div>

              <div className="relative group">
                <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-2">Inquiry Type</label>
                <div className="relative">
                  <select className="w-full appearance-none bg-transparent border-b border-gray-700 text-brand-light py-2 focus:outline-none focus:border-brand-gold transition-colors cursor-pointer outline-none">
                    <option className="bg-brand-dark" value="general">General Inquiry</option>
                    <option className="bg-brand-dark" value="sales">Vehicle Sales</option>
                    <option className="bg-brand-dark" value="import">Direct Import Request</option>
                  </select>
                  <i className="fa-solid fa-chevron-down absolute right-0 top-3 text-brand-gold text-xs pointer-events-none"></i>
                </div>
              </div>
              
              <div className="relative group">
                <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-2">Message</label>
                <textarea rows={4} required className="w-full bg-transparent border-b border-gray-700 text-brand-light py-2 focus:outline-none focus:border-brand-gold transition-colors resize-none" placeholder="How can we assist you today?"></textarea>
              </div>
              
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="bg-brand-gold text-black px-10 py-4 font-medium tracking-widest uppercase text-sm hover:bg-brand-goldhover transition-all duration-300 rounded-sm w-full md:w-auto min-w-[200px] flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <i className="fa-solid fa-circle-notch fa-spin"></i> Sending...
                  </>
                ) : (
                  <>Send Message <i className="fa-solid fa-paper-plane"></i></>
                )}
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </div>
  );
}