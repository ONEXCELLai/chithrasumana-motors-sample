// app/about/page.tsx
"use client";
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

export default function About() {
  return (
    <div className="bg-brand-black min-h-screen">
      
      {/* 1. HERO SECTION */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=1920" 
            alt="Chithrasumana Heritage" 
            fill
            className="object-cover opacity-40"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/80 to-transparent" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-10">
          <motion.p 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="text-brand-gold tracking-[0.3em] uppercase text-sm mb-4 font-semibold"
          >
            Our Heritage
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl md:text-7xl font-serif mb-6 leading-tight"
          >
            Two Decades <span className="italic font-light">of</span><br/>Unbroken Trust
          </motion.h1>
        </div>
      </section>

      {/* 2. THE STORY SECTION */}
      <section className="py-24 bg-brand-black">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <motion.div 
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
              className="relative h-[500px] rounded-sm overflow-hidden border border-gray-800"
            >
              <Image 
                src="https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&q=80&w=1000" 
                alt="Direct Imports Japan" 
                fill
                className="object-cover"
              />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="text-3xl md:text-5xl font-serif mb-8">The Chithrasumana Promise</h2>
              <p className="text-gray-400 mb-6 leading-relaxed font-light text-lg">
                Established in 2006, Chithrasumana Motors began with a simple yet powerful vision: to bring the uncompromising quality of Japanese automotive engineering directly to the discerning drivers of Sri Lanka. 
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed font-light text-lg">
                Located in the heart of Malabe, we have grown from a modest dealership into one of the country&apos;s most respected direct importers. We achieved this not through aggressive sales, but through absolute transparency. 
              </p>
              
              <div className="p-6 bg-brand-dark border-l-4 border-brand-gold rounded-r-sm">
                <p className="font-serif text-xl italic text-gray-200">
                  &quot;Every vehicle we import is backed by a 100% verified original Japanese auction sheet. No hidden histories, no tampered mileage. Just pure authenticity.&quot;
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE US (GRID) */}
      <section className="py-24 bg-brand-dark border-t border-gray-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif">The Standard of Excellence</h2>
            <div className="w-16 h-1 bg-brand-gold mx-auto mt-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="p-8 border border-gray-800 bg-brand-black hover:border-brand-gold/50 transition-colors rounded-sm">
              <i className="fa-solid fa-file-signature text-brand-gold text-3xl mb-6"></i>
              <h4 className="font-serif text-xl mb-3">Verified Auction Sheets</h4>
              <p className="text-gray-500 text-sm font-light leading-relaxed">
                We provide the original auction grade and sheet for every single import, ensuring complete transparency of the vehicle&apos;s history and condition.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="p-8 border border-gray-800 bg-brand-black hover:border-brand-gold/50 transition-colors rounded-sm">
              <i className="fa-solid fa-ship text-brand-gold text-3xl mb-6"></i>
              <h4 className="font-serif text-xl mb-3">Direct Importers</h4>
              <p className="text-gray-500 text-sm font-light leading-relaxed">
                By purchasing directly from Japanese auctions, we eliminate middleman fees, passing the value directly to our clients without compromising quality.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="p-8 border border-gray-800 bg-brand-black hover:border-brand-gold/50 transition-colors rounded-sm">
              <i className="fa-solid fa-handshake-angle text-brand-gold text-3xl mb-6"></i>
              <h4 className="font-serif text-xl mb-3">20+ Years Legacy</h4>
              <p className="text-gray-500 text-sm font-light leading-relaxed">
                Two decades of survival in the automotive industry is a testament to the trust our clients have placed in our integrity and after-sales support.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }} className="p-8 border border-gray-800 bg-brand-black hover:border-brand-gold/50 transition-colors rounded-sm">
              <i className="fa-solid fa-car-on text-brand-gold text-3xl mb-6"></i>
              <h4 className="font-serif text-xl mb-3">Premium Selection</h4>
              <p className="text-gray-500 text-sm font-light leading-relaxed">
                We do not import in bulk. Every vehicle in our showroom is hand-picked by our experts in Japan for its exceptional grade and specification.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 4. CTA SECTION */}
      <section className="py-24 bg-brand-black text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-serif mb-6">Ready to Experience the Difference?</h2>
          <p className="text-gray-400 mb-10 font-light text-lg">
            Visit our showroom in Malabe and let our experts guide you to your next perfect vehicle.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link href="/showroom" className="bg-brand-gold text-black px-10 py-4 font-medium tracking-widest uppercase text-sm hover:bg-brand-goldhover transition-colors duration-300 rounded-sm">
              Browse Inventory
            </Link>
            <Link href="/contact" className="border border-brand-gold text-brand-gold px-10 py-4 font-medium tracking-widest uppercase text-sm hover:bg-brand-gold hover:text-black transition-colors duration-300 rounded-sm">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}