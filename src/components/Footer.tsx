import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, MessageSquare, Facebook, Youtube, HeartPulse, ChevronRight, Globe } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-8 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Column 1: Business Identity */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2.5 group" id="footer-logo">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-400 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
                <HeartPulse size={20} className="stroke-[2.5]" />
              </div>
              <div>
                <span className="text-lg font-extrabold tracking-tight text-white">
                  Kumar Medical
                </span>
                <span className="block text-[9px] tracking-widest uppercase font-mono font-bold text-blue-400">
                  Belaganj, Bihar
                </span>
              </div>
            </Link>
            <p className="text-slate-400 text-xs leading-relaxed">
              Your most trusted local pharmacy store in Belaganj, Gaya (Bihar). Providing 100% genuine prescribed medicines, OTC health products, supplements, and child wellness supplies.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-blue-600 text-slate-400 hover:text-white flex items-center justify-center transition-colors border border-slate-800"
                aria-label="Facebook"
                id="social-fb"
              >
                <Facebook size={14} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-blue-600 text-slate-400 hover:text-white flex items-center justify-center transition-colors border border-slate-800"
                aria-label="YouTube"
                id="social-yt"
              >
                <Youtube size={14} />
              </a>
              <a
                href="https://wa.me/919572961483"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-blue-600 text-slate-400 hover:text-white flex items-center justify-center transition-colors border border-slate-800"
                aria-label="WhatsApp"
                id="social-wa"
              >
                <MessageSquare size={14} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-5 border-l-2 border-blue-500 pl-3">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs">
              {[
                { name: 'Home Landing', path: '/' },
                { name: 'Who We Are (About)', path: '/about' },
                { name: 'Pharmacy Services', path: '/services' },
                { name: 'Medicine Stock Checker', path: '/services#stock-checker' },
                { name: 'Store Gallery', path: '/gallery' },
                { name: 'Contact & Order', path: '/contact' }
              ].map((link, idx) => (
                <li key={idx}>
                  <Link
                    to={link.path}
                    className="flex items-center gap-1.5 hover:text-white transition-colors"
                    id={`footer-link-${idx}`}
                  >
                    <ChevronRight size={10} className="text-blue-500" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact & Store Details */}
          <div className="space-y-3.5 text-xs">
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-1 border-l-2 border-blue-500 pl-3">
              Store Details
            </h4>
            <div className="flex gap-2">
              <MapPin size={16} className="text-blue-500 shrink-0 mt-0.5" />
              <p className="leading-relaxed text-slate-400">
                Kumar Medical, Patna-Gaya Highway (NH-22), Belaganj Market, Near Railway Station, Belaganj, Bihar 804403
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={14} className="text-blue-500" />
              <span>+91 95729 61483</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={14} className="text-blue-500" />
              <span>kumar.medical.belaganj@gmail.com</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={14} className="text-blue-500 font-bold" />
              <span>Open 7 Days: 8:00 AM - 10:00 PM</span>
            </div>
          </div>

          {/* Column 4: Location Map */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-5 border-l-2 border-blue-500 pl-3">
              Our Location
            </h4>
            <div className="rounded-xl overflow-hidden border border-slate-800 shadow-lg bg-slate-900 p-1.5 h-36">
              {/* Embed Google Map with address: Belaganj Bihar 804403 */}
              <iframe
                title="Kumar Medical Belaganj"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3617.9737976867623!2d84.9751954!3d24.9329763!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f323c2800d14b3%3A0xe67be8fb1c6fb6ea!2sBelaganj%2C%20Bihar%20804403!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-full rounded-lg filter invert-[0.85] contrast-[1.2]"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                id="footer-google-map-iframe"
              ></iframe>
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-slate-900 py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <div>
            <p className="text-slate-500">
              © {currentYear} <strong>Kumar Medical</strong>. All rights reserved.
            </p>
            <p className="text-[10px] text-slate-600 mt-1">
              Disclaimer: The products listed on this website are for information purposes. All prescription orders require verification of a valid prescription signed by a registered practitioner.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-slate-500">
            <Link to="/contact" className="hover:text-blue-400 transition-colors" id="footer-privacy">Privacy Policy</Link>
            <Link to="/contact" className="hover:text-blue-400 transition-colors" id="footer-terms">Terms of Service</Link>
            <span className="text-slate-800">|</span>
            <div className="flex items-center gap-1 text-slate-400">
              <span>Developed by</span>
              <a
                href="https://main.webmakerit.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 font-bold hover:underline inline-flex items-center gap-0.5"
                id="footer-author-wmit"
              >
                WMIT <Globe size={11} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
