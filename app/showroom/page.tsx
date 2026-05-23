// app/showroom/page.tsx
"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { cars } from '@/data/cars';

export default function Showroom() {
  const [brandFilter, setBrandFilter] = useState('All');
  const [priceFilter, setPriceFilter] = useState('All');

  // Filter Logic
  const filteredCars = cars.filter(car => {
    const matchesBrand = brandFilter === 'All' || car.brand === brandFilter;
    let matchesPrice = true;
    if (priceFilter === 'Under 15M') matchesPrice = car.priceValue < 15000000;
    if (priceFilter === '15M - 30M') matchesPrice = car.priceValue >= 15000000 && car.priceValue <= 30000000;
    if (priceFilter === 'Over 30M') matchesPrice = car.priceValue > 30000000;
    return matchesBrand && matchesPrice;
  });

  return (
    <div className="pt-32 pb-24 bg-brand-black min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="text-center mb-16">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-brand-gold tracking-[0.2em] uppercase text-xs mb-2">
            Complete Inventory
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-4xl md:text-5xl font-serif">
            The Showroom
          </motion.h1>
          <div className="w-16 h-1 bg-brand-gold mx-auto mt-6"></div>
        </div>

        {/* --- PREMIUM FILTER SECTION --- */}
        <div className="flex flex-col md:flex-row gap-8 justify-center mb-16 border-y border-gray-900 py-8">
          
          <div className="flex flex-col gap-3 w-full md:w-64 relative">
            <label className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-500">Filter by Brand</label>
            <div className="relative">
              <select 
                className="w-full appearance-none bg-transparent border-b border-gray-700 text-brand-light pb-2 pr-8 focus:border-brand-gold outline-none text-sm transition-colors cursor-pointer"
                value={brandFilter}
                onChange={(e) => setBrandFilter(e.target.value)}
              >
                <option value="All" className="bg-brand-dark">All Marques</option>
                <option value="Toyota" className="bg-brand-dark">Toyota</option>
                <option value="Honda" className="bg-brand-dark">Honda</option>
                <option value="Mercedes" className="bg-brand-dark">Mercedes-Benz</option>
                <option value="Lexus" className="bg-brand-dark">Lexus</option>
                <option value="Nissan" className="bg-brand-dark">Nissan</option>
                <option value="Suzuki" className="bg-brand-dark">Suzuki</option>
              </select>
              <i className="fa-solid fa-chevron-down absolute right-2 top-1 text-brand-gold text-xs pointer-events-none"></i>
            </div>
          </div>

          <div className="flex flex-col gap-3 w-full md:w-64 relative">
            <label className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-500">Filter by Price</label>
            <div className="relative">
              <select 
                className="w-full appearance-none bg-transparent border-b border-gray-700 text-brand-light pb-2 pr-8 focus:border-brand-gold outline-none text-sm transition-colors cursor-pointer"
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value)}
              >
                <option value="All" className="bg-brand-dark">Any Price Point</option>
                <option value="Under 15M" className="bg-brand-dark">Under Rs. 15 Million</option>
                <option value="15M - 30M" className="bg-brand-dark">Rs. 15M - Rs. 30M</option>
                <option value="Over 30M" className="bg-brand-dark">Over Rs. 30 Million</option>
              </select>
              <i className="fa-solid fa-chevron-down absolute right-2 top-1 text-brand-gold text-xs pointer-events-none"></i>
            </div>
          </div>
          
        </div>

        {/* --- INVENTORY GRID --- */}
        {filteredCars.length === 0 ? (
          <div className="text-center py-20 text-gray-500 border border-gray-900 rounded-sm bg-brand-gray/30">
            <i className="fa-solid fa-car-side text-4xl mb-4 text-gray-700"></i>
            <p className="tracking-widest uppercase text-sm">No vehicles match your refined selection.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {/* අර කලින් තිබුණු map function එකම මෙතන තියෙනවා */}
            {filteredCars.map((car, index) => (
              <motion.div 
                key={car.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group flex flex-col bg-brand-gray p-4 rounded-sm border border-gray-900 hover:border-brand-gold/30 transition-colors"
              >
                <div className="relative w-full h-64 mb-6 overflow-hidden rounded-sm cursor-pointer">
                  <Link href={`/showroom/${car.id}`}>
                    <Image src={car.image} alt={car.model} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  </Link>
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
        )}
      </div>
    </div>
  );
}