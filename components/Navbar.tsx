"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Showroom', href: '/showroom' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <nav className={`fixed w-full z-50 transition-all duration-300 px-6 md:px-16 ${isScrolled ? 'py-4 bg-brand-black shadow-2xl border-b border-gray-900' : 'py-6 bg-gradient-to-b from-black/80 to-transparent'}`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center relative">
          
          <Link href="/" className="text-xl md:text-2xl font-serif tracking-widest font-semibold text-brand-light flex items-center gap-2 z-50">
            <span className="text-brand-gold text-lg">❖</span> CHITHRASUMANA
          </Link>
          
          <div className="hidden md:flex space-x-10 text-sm tracking-wider uppercase font-medium">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                className={`transition-colors hover-underline-animation ${pathname === link.href ? 'text-brand-gold' : 'text-brand-light hover:text-brand-gold'}`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-brand-light text-2xl focus:outline-none z-50"
            aria-label="Toggle Mobile Menu"
          >
            <i className={`fa-solid transition-all duration-300 ${isMobileMenuOpen ? 'fa-xmark text-brand-gold' : 'fa-bars'}`}></i>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ type: "tween", duration: 0.4, ease: "easeInOut" }}
            className="fixed inset-0 z-40 bg-brand-black/95 backdrop-blur-xl flex flex-col justify-center items-center md:hidden border-b border-brand-gold/20"
          >
            <div className="flex flex-col items-center space-y-8 w-full px-6">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + (index * 0.1) }}
                  className="w-full text-center"
                >
                  <Link 
                    href={link.href} 
                    // Link එක click කරාම menu එක close වෙනවා
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block text-3xl font-serif tracking-widest transition-colors py-2 ${pathname === link.href ? 'text-brand-gold' : 'text-brand-light hover:text-brand-gold'}`}
                  >
                    {link.name}
                  </Link>
                  {pathname === link.href && (
                    <motion.div layoutId="mobile-nav-indicator" className="w-8 h-[2px] bg-brand-gold mx-auto mt-2" />
                  )}
                </motion.div>
              ))}
              
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
                className="mt-12 pt-8 border-t border-gray-800 w-full text-center flex flex-col gap-4"
              >
                <a href="tel:0777420421" className="text-brand-gold text-lg tracking-widest flex items-center justify-center gap-2">
                  <i className="fa-solid fa-phone text-sm"></i> 077 742 0421
                </a>
                <div className="flex justify-center gap-6 mt-4">
                  <a href="#" className="text-gray-500 hover:text-brand-gold text-xl"><i className="fa-brands fa-facebook"></i></a>
                  <a href="#" className="text-gray-500 hover:text-brand-gold text-xl"><i className="fa-brands fa-instagram"></i></a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}