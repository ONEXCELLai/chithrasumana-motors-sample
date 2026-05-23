// app/showroom/[id]/page.tsx
"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { cars } from '@/data/cars';

export default function CarDetails() {
  const params = useParams();
  const carId = params.id as string;
  
  // URL එකේ තියෙන ID එකෙන් කාර් එක හොයාගන්නවා
  const car = cars.find(c => c.id === carId);

  // Gallery එකේ Main Image එක මාරු කරන්න State එකක්
const [activeImage, setActiveImage] = useState(car?.gallery[0] || car?.image || "");

  if (!car) {
    return <div className="pt-40 text-center text-white h-screen">Vehicle not found.</div>;
  }

  return (
    <div className="pt-32 pb-24 bg-brand-black min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Back Button */}
        <Link href="/showroom" className="text-gray-400 hover:text-brand-gold transition-colors mb-8 inline-flex items-center gap-2 uppercase tracking-widest text-xs">
          <i className="fa-solid fa-arrow-left"></i> Back to Collection
        </Link>
        
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-16">
          
          {/* Left Column: Image Gallery */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            {/* Main Active Image */}
            <div className="w-full h-[400px] md:h-[500px] relative rounded-sm overflow-hidden mb-4 border border-gray-800">
              <Image src={activeImage || ""} alt={car.model} fill className="object-cover" priority />
            </div>
            
            {/* Thumbnails */}
            <div className="flex gap-4 overflow-x-auto pb-2 custom-scrollbar">
              {car.gallery.map((img, idx) => (
                <div 
                  key={idx} 
                  onClick={() => setActiveImage(img)}
                  className={`relative w-32 h-24 shrink-0 rounded-sm overflow-hidden cursor-pointer border-2 transition-all ${activeImage === img ? 'border-brand-gold' : 'border-transparent opacity-60 hover:opacity-100'}`}
                >
                  <Image src={img} alt={`${car.model} view ${idx + 1}`} fill className="object-cover" />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Car Details & Specs */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="flex flex-col justify-center">
            
            <p className="text-brand-gold tracking-[0.2em] uppercase text-sm mb-2">{car.year} | {car.brand}</p>
            <h1 className="text-4xl md:text-5xl font-serif mb-6">{car.model}</h1>
            <p className="text-3xl font-light text-gray-200 mb-8">{car.priceLabel}</p>
            
            <p className="text-gray-400 leading-relaxed font-light mb-10 border-l-2 border-brand-gold pl-6 py-2">
              {car.desc}
            </p>

            {/* Specifications Grid */}
            <div className="grid grid-cols-2 gap-y-6 gap-x-12 border-t border-b border-gray-800 py-8 mb-10">
              <div>
                <span className="block text-xs uppercase tracking-widest text-gray-500 mb-1">Engine</span>
                <span className="text-sm text-brand-light font-medium">{car.engine}</span>
              </div>
              <div>
                <span className="block text-xs uppercase tracking-widest text-gray-500 mb-1">Mileage</span>
                <span className="text-sm text-brand-light font-medium">{car.mileage}</span>
              </div>
              <div>
                <span className="block text-xs uppercase tracking-widest text-gray-500 mb-1">Transmission</span>
                <span className="text-sm text-brand-light font-medium">{car.transmission}</span>
              </div>
              <div>
                <span className="block text-xs uppercase tracking-widest text-gray-500 mb-1">Exterior Color</span>
                <span className="text-sm text-brand-light font-medium">{car.exteriorColor}</span>
              </div>
              <div>
                <span className="block text-xs uppercase tracking-widest text-gray-500 mb-1">Interior Color</span>
                <span className="text-sm text-brand-light font-medium">{car.interiorColor}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Link href="/contact" className="bg-brand-gold text-black px-10 py-4 font-medium tracking-widest uppercase text-sm hover:bg-brand-goldhover transition-colors duration-300 rounded-sm text-center grow md:grow-0">
                Inquire Now
              </Link>
            </div>
            
          </motion.div>
        </div>
      </div>
    </div>
  );
}