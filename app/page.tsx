// app/page.tsx
"use client";
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { cars } from '@/data/cars';

export default function Home() {
  // අලුතින් ආපු වාහන විතරක් filter කරගන්නවා
  const newArrivals = cars.filter(car => car.isNewArrival);

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=1920" 
            alt="Luxury Car" 
            fill
            className="object-cover opacity-60"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-black/40" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-brand-gold tracking-[0.3em] uppercase text-sm mb-4"
          >
            DIRECT JAPANESE IMPORTS
          </motion.p>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif mb-6 leading-tight"
          >
            Driven <span className="italic font-light">by</span><br />Trust & Excellence
          </motion.h1>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row justify-center gap-6 mt-12"
          >
            {/* මේ Button එක click කරාම Showroom page එකට යනවා */}
            <Link href="/showroom" className="bg-brand-gold text-black px-10 py-4 font-medium tracking-widest uppercase text-sm hover:bg-brand-goldhover transition-colors duration-300 rounded-sm">
              Explore Inventory
            </Link>
          </motion.div>
        </div>
      </section>

      {/* NEW ARRIVALS SECTION */}
      <section className="py-24 bg-brand-black">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
              <h2 className="text-3xl md:text-5xl font-serif">New Arrivals</h2>
              <div className="w-24 h-1 bg-brand-gold mt-6" />
            </div>
            <Link href="/showroom" className="text-brand-gold hover:text-white transition-colors mt-6 md:mt-0 uppercase tracking-widest text-sm flex items-center gap-2 group">
              View All Vehicles <i className="fa-solid fa-arrow-right transform group-hover:translate-x-2 transition-transform"></i>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {newArrivals.slice(0, 3).map((car, index) => (
              <motion.div 
                key={car.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="group flex flex-col bg-brand-gray p-4 rounded-sm border border-gray-900 hover:border-brand-gold/30 transition-colors"
              >
                <div className="relative w-full h-64 mb-6 overflow-hidden rounded-sm cursor-pointer">
                  <Link href={`/showroom/${car.id}`}>
                    <Image 
                      src={car.image} 
                      alt={car.model} 
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </Link>
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                  <div className="absolute top-4 right-4 bg-red-600/90 backdrop-blur-sm px-3 py-1 text-[10px] tracking-widest text-white uppercase rounded-sm z-10">
                    Just Arrived
                  </div>
                  <div className="absolute bottom-4 left-4 bg-brand-black/90 px-3 py-1 border border-gray-800 text-xs tracking-widest text-brand-gold uppercase">
                    {car.year}
                  </div>
                </div>
                
                <div className="flex flex-col grow">
                  <h3 className="text-xl font-serif text-brand-light">{car.brand}</h3>
                  <p className="text-lg text-gray-400 font-light mb-4">{car.model}</p>
                  
                  <div className="flex justify-between items-center border-t border-gray-800 pt-4 mt-auto">
                    <span className="text-brand-gold font-medium tracking-wide text-sm">{car.priceLabel}</span>
                    <Link href={`/showroom/${car.id}`} className="text-xs text-brand-light uppercase tracking-widest border border-gray-700 px-4 py-2 hover:bg-brand-gold hover:text-black hover:border-brand-gold transition-colors">
                      Details
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}