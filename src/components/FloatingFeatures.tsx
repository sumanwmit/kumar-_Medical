import { useState, useEffect } from 'react';
import { MessageSquare, Phone, ArrowUp, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FloatingFeatures() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const whatsappLink = "https://wa.me/919572961483?text=Hello%20Kumar%20Medical,%20I%20would%20like%20to%20inquire%20about%20medicines.";

  return (
    <>
      {/* Sticky Bottom Actions Container */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-center gap-3">
        
        {/* Back To Top Button */}
        {isVisible && (
          <button
            onClick={scrollToTop}
            className="w-11 h-11 rounded-full bg-slate-900 hover:bg-slate-800 text-white flex items-center justify-center shadow-xl transition-all duration-300 hover:-translate-y-1 border border-slate-800 focus:outline-none"
            title="Scroll to Top"
            id="btn-back-to-top"
          >
            <ArrowUp size={18} className="stroke-[2.5]" />
          </button>
        )}

        {/* Direct Call Button */}
        <a
          href="tel:9572961483"
          className="w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center shadow-xl transition-all duration-300 hover:-translate-y-1 focus:outline-none"
          title="Call Pharmacist"
          id="btn-floating-call"
        >
          <Phone size={20} className="stroke-[2.5]" />
        </a>

        {/* Floating WhatsApp Action Button */}
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-1 relative group focus:outline-none"
          title="Order via WhatsApp"
          id="btn-floating-whatsapp"
        >
          <span className="absolute right-16 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md">
            Order on WhatsApp (9572961483)
          </span>
          {/* Animated ripple ring */}
          <span className="absolute inset-0 rounded-full border-4 border-emerald-400 animate-ping opacity-40"></span>
          <MessageSquare size={24} className="stroke-[2.5] fill-white/10" />
        </a>
      </div>

      {/* Persistent Bottom Sticky Action Bar on Mobile Screen Viewports */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 dark:bg-slate-950/95 border-t border-slate-150 dark:border-slate-850 p-3 flex gap-2 backdrop-blur-md shadow-2xl">
        <Link
          to="/services"
          className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-center rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all"
          id="sticky-bar-stock"
        >
          <ShoppingCart size={16} />
          Check Stock
        </Link>
        <Link
          to="/contact"
          className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white text-center rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-md"
          id="sticky-bar-order"
        >
          <MessageSquare size={16} />
          WhatsApp Order
        </Link>
      </div>
    </>
  );
}
