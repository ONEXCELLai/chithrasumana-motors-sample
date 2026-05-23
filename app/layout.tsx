// app/layout.tsx
import Link from 'next/link';
import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Chithrasumana Motors | Premium Japanese Imports",
  description: "Sri Lanka's premier direct Japanese automobile importers since 2006.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </head>
      <body className="antialiased font-sans bg-brand-black text-brand-light flex flex-col min-h-screen">
        
        {/* Navbar එක Layout එකේ දැම්මම හැම Page එකටම auto එනවා */}
        <Navbar />

        {/* Main Content Area */}
        <main className="flex-grow">
          {children}
        </main>

        {/* Updated Detailed Footer */}
        <footer className="bg-brand-dark border-t border-gray-900 pt-16 pb-8 mt-auto">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 border-b border-gray-800 pb-12">
              
              {/* Brand Info */}
              <div className="md:col-span-1">
                <div className="text-xl font-serif tracking-widest font-semibold text-brand-light flex items-center gap-2 mb-6">
                  <i className="fa-solid fa-gem text-brand-gold"></i>
                  CHITHRASUMANA
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  Sri Lanka&apos;s premier direct Japanese automobile importers. 100% verified auction sheets and zero middleman fees since 2006.
                </p>
                <div className="flex space-x-4">
                  <a href="#" className="text-gray-500 hover:text-brand-gold transition-colors text-lg"><i className="fa-brands fa-facebook"></i></a>
                  <a href="#" className="text-gray-500 hover:text-brand-gold transition-colors text-lg"><i className="fa-brands fa-youtube"></i></a>
                  <a href="#" className="text-gray-500 hover:text-brand-gold transition-colors text-lg"><i className="fa-brands fa-instagram"></i></a>
                </div>
              </div>

              {/* Quick Links */}
<div>
  <h4 className="text-brand-gold tracking-widest uppercase text-sm mb-6 font-semibold">Quick Links</h4>
  <ul className="space-y-3 text-sm text-gray-400">
    <li><Link href="/" className="hover:text-brand-light transition-colors">Home</Link></li>
    <li><Link href="/showroom" className="hover:text-brand-light transition-colors">Explore Inventory</Link></li>
    <li><Link href="/about" className="hover:text-brand-light transition-colors">About Us</Link></li>
    <li><Link href="/contact" className="hover:text-brand-light transition-colors">Contact Sales</Link></li>
  </ul>
</div>

              {/* Contact Info */}
              <div>
                <h4 className="text-brand-gold tracking-widest uppercase text-sm mb-6 font-semibold">Contact Us</h4>
                <ul className="space-y-4 text-sm text-gray-400">
                  <li className="flex gap-3">
                    <i className="fa-solid fa-location-dot mt-1 text-brand-gold"></i>
                    <span>No. 508/10, Thalangama North,<br/>Thalahena, Malabe.</span>
                  </li>
                  <li className="flex gap-3">
                    <i className="fa-solid fa-phone mt-1 text-brand-gold"></i>
                    <span>077 742 0421 <br/> 077 755 9696</span>
                  </li>
                  <li className="flex gap-3">
                    <i className="fa-solid fa-envelope mt-1 text-brand-gold"></i>
                    <span>chithrasumanamotors@gmail.com</span>
                  </li>
                </ul>
              </div>

              {/* Business Hours */}
              <div>
                <h4 className="text-brand-gold tracking-widest uppercase text-sm mb-6 font-semibold">Business Hours</h4>
                <ul className="space-y-3 text-sm text-gray-400">
                  <li className="flex justify-between">
                    <span>Mon - Sat:</span>
                    <span>9:00 AM - 6:00 PM</span>
                  </li>
                  <li className="flex justify-between text-brand-gold">
                    <span>Sunday:</span>
                    <span>Closed</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 tracking-wider">
              <p>&copy; {new Date().getFullYear()} Chithrasumana Motors. All rights reserved.</p>
              <div className="flex space-x-4 mt-4 md:mt-0">
                <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}