import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Pill, ShieldCheck, HeartPulse, Clock, Phone } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Store Gallery', path: '/gallery' },
    { name: 'Contact & Order', path: '/contact' }
  ];

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname === path;
  };

  return (
    <>
      {/* Top Notification/Utility Bar */}
      <div className="bg-blue-950 text-blue-100/90 text-xs py-2 px-4 border-b border-blue-900/30 font-medium">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Clock size={12} className="text-blue-400" />
              Open Daily: 8:00 AM - 10:00 PM
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5">
              <ShieldCheck size={12} className="text-blue-400" />
              100% Certified Genuine Medicines
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a href="tel:9572961483" className="hover:text-white transition-colors flex items-center gap-1.5">
              <Phone size={12} className="text-blue-400" />
              Call Pharmacist: +91 95729 61483
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-white/90 dark:bg-slate-950/90 backdrop-blur-md shadow-lg border-b border-slate-100 dark:border-slate-900/80'
            : 'bg-white/70 dark:bg-slate-950/70 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo Section */}
          <Link to="/" className="flex items-center gap-2.5 group" id="link-brand-logo">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-400 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform duration-300">
              <HeartPulse size={24} className="stroke-[2.5]" />
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 to-blue-800 dark:from-white dark:to-blue-400 bg-clip-text text-transparent">
                Kumar Medical
              </span>
              <span className="block text-[10px] tracking-widest uppercase font-mono font-bold text-blue-600 dark:text-blue-400 mt-0.5">
                Belaganj • Pharmacy
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1.5">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-xl text-sm font-semibold tracking-wide transition-all duration-200 ${
                  isActive(link.path)
                    ? 'text-blue-700 bg-blue-50 dark:text-blue-300 dark:bg-blue-950/40 font-bold'
                    : 'text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400 hover:bg-slate-50 dark:hover:bg-slate-900/40'
                }`}
                id={`nav-desktop-${link.name.replace(/\s+/g, '-').toLowerCase()}`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* CTA & Actions */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/contact"
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white rounded-xl text-sm font-bold shadow-md shadow-blue-600/10 hover:shadow-blue-600/25 transition-all hover:-translate-y-0.5"
              id="nav-desktop-order-cta"
            >
              Order on WhatsApp
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors focus:outline-none"
            aria-label="Toggle menu"
            id="btn-mobile-menu-toggle"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        <div
          className={`md:hidden fixed inset-x-0 top-32 bg-white dark:bg-slate-950 border-b border-slate-100 dark:border-slate-900 shadow-2xl transition-all duration-300 ease-in-out ${
            isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
          }`}
        >
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block px-4 py-3 rounded-xl text-base font-semibold ${
                  isActive(link.path)
                    ? 'text-blue-700 bg-blue-50 dark:text-blue-300 dark:bg-blue-950/40'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900'
                }`}
                id={`nav-mobile-${link.name.replace(/\s+/g, '-').toLowerCase()}`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-900">
              <Link
                to="/contact"
                className="block w-full py-3 bg-blue-600 hover:bg-blue-700 text-white text-center rounded-xl font-bold shadow-md"
                id="nav-mobile-order-cta"
              >
                Order on WhatsApp
              </Link>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
