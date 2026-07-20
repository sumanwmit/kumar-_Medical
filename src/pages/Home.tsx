import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShoppingBag, ChevronRight, MessageSquare, ShieldCheck, Clock, Award, Star, ArrowRight, HelpCircle, Heart, Activity, Phone } from 'lucide-react';

const popularProducts = [
  { name: 'Dolo 650 mg', desc: 'Fast fever & pain relief', mrp: 30.00, brand: 'Micro Labs', tag: 'Ailment' },
  { name: 'Electral ORS Powder', desc: 'WHO-recommended rehydration formula', mrp: 22.00, brand: 'FDC Ltd', tag: 'Wellness' },
  { name: 'Shelcal 500 Calcium', desc: 'Bone density support with Vitamin D3', mrp: 120.00, brand: 'Torrent Pharma', tag: 'Supplements' },
  { name: 'Volini Pain Relief Spray', desc: 'Instant joint and muscle pain relief', mrp: 160.00, brand: 'Sun Pharma', tag: 'First Aid' }
];

const featuredServices = [
  { id: 'pres', title: 'Prescription Dispensing', desc: 'Certified pharmacists double-check your prescription for safe medication delivery.', icon: '📜' },
  { id: 'otc', title: 'OTC Essential Store', desc: 'Quick access to everyday cold, cough, and digestive remedies.', icon: '💊' },
  { id: 'supp', title: 'Supplements & Vitamins', desc: 'Boost immunity and vitality with high-quality certified supplements.', icon: '🍊' },
  { id: 'baby', title: 'Mother & Infant Care', desc: 'Premium baby food, diapers, creams, and pediatric necessities.', icon: '🍼' },
  { id: 'device', title: 'Smart Health Devices', desc: 'Accurate BP monitors, nebulizers, thermometers, and glucometers.', icon: '🩺' },
  { id: 'deliv', title: 'Express Local Delivery', desc: 'Superfast delivery of medicines to any neighborhood in Belaganj.', icon: '🛵' }
];

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* 1. HERO BANNER */}
      <section className="relative bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white pt-12 pb-24 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1631549911918-958b3e400491?q=80&w=1600')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold uppercase tracking-wider">
              <Activity size={12} className="animate-pulse" /> Belaganj's Premier Medical Hub
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Genuine Medicines, <br />
              <span className="bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent">
                Instantly Available.
              </span>
            </h1>
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Kumar Medical is your trusted healthcare partner in Belaganj, Bihar (804403). We combine personalized care with modern inventory tracking. Search medicine availability online and order via WhatsApp!
            </p>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-3 gap-4 pt-4 max-w-lg mx-auto lg:mx-0">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-3 text-center">
                <span className="block text-2xl font-black text-blue-400">15+</span>
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Years Trust</span>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-3 text-center">
                <span className="block text-2xl font-black text-blue-400">100%</span>
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Certified</span>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-3 text-center">
                <span className="block text-2xl font-black text-blue-400">95729...</span>
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Live Support</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <Link
                to="/services"
                className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold shadow-lg shadow-blue-600/20 hover:shadow-blue-500/40 transition-all text-center flex items-center justify-center gap-2"
                id="hero-btn-checker"
              >
                <ShoppingBag size={18} />
                Search Medicine Stock
              </Link>
              <a
                href="https://wa.me/919572961483?text=Hello%20Kumar%20Medical,%20I%20would%20like%20to%20order%20medicines."
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-white/10 hover:bg-white/15 border border-white/20 text-white rounded-2xl font-bold transition-all text-center flex items-center justify-center gap-2"
                id="hero-btn-wa"
              >
                <MessageSquare size={18} className="text-blue-400" />
                Quick WhatsApp Order
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative hidden lg:block">
            <div className="aspect-square w-full max-w-md mx-auto relative">
              {/* Outer neon pulse rings */}
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-indigo-400 rounded-3xl rotate-6 opacity-20 blur-xl animate-pulse"></div>
              {/* Inside core image card */}
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-800 to-slate-900 border border-slate-700 rounded-3xl p-6 flex flex-col justify-between shadow-2xl relative z-10 overflow-hidden">
                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-blue-500/10 rounded-full blur-2xl"></div>
                
                {/* Header mock card */}
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400">
                      <ShieldCheck size={18} />
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-300">SECURE DISPENSING</span>
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse"></span>
                </div>

                <div className="my-auto space-y-3">
                  <span className="text-[11px] font-bold text-blue-400 tracking-widest uppercase block">Verified Local Pharmacy</span>
                  <blockquote className="text-xl font-medium text-slate-100 italic leading-snug">
                    "Helping Belaganj stay healthy since 2011 with certified, genuine pharma solutions."
                  </blockquote>
                  <span className="text-xs text-slate-400 block font-semibold">— Dr. Kumar, Head Pharmacist</span>
                </div>

                <div className="flex items-center justify-between border-t border-slate-800 pt-4 text-xs">
                  <span className="text-slate-400 flex items-center gap-1.5"><Clock size={12} /> Live Stock Synced</span>
                  <span className="text-blue-400 font-bold">Patna-Gaya Hwy, Bihar</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SHORT ABOUT PREVIEW */}
      <section className="py-20 bg-white dark:bg-slate-950 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 relative">
            <img
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800"
              alt="Pharmacist dispensing medicines"
              className="rounded-3xl shadow-xl border border-slate-100 dark:border-slate-900 w-full object-cover aspect-[4/3]"
              loading="lazy"
            />
            <div className="absolute -bottom-6 -right-6 bg-slate-900 text-white rounded-2xl p-5 shadow-2xl border border-slate-800 max-w-[200px] hidden sm:block">
              <span className="text-3xl font-extrabold text-blue-400 block">15+</span>
              <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Years Serving Gaya District</span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <span className="text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest block">Who We Are</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
              Belaganj's Trusted Partner in Healthcare & Well-being
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
              Established with a deep commitment to patient care, Kumar Medical has served as a cornerstone of Belaganj, Bihar. We go beyond just dispensing medications—we provide compassionate guidance, ensure 100% genuine formulation, and make sure essential health products are available to every local resident of Gaya district.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-700 dark:text-slate-300 pt-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                <span>Licensed Pharmacists on Duty</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                <span>Affordable Pricing with Discounts</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                <span>Cold Chain Storage for Vaccines</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                <span>Home Care Medical Supplies</span>
              </div>
            </div>
            <div className="pt-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-bold transition-all text-sm group"
                id="home-about-readmore"
              >
                Read Our Full Story <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED SERVICES (Max 6) */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/40 px-4 sm:px-6 lg:px-8 border-y border-slate-100 dark:border-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest block">Comprehensive Solutions</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Our Professional Pharmacy Services
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              We carry a complete inventory to satisfy all pharmaceutical, therapeutic, and clinical support needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredServices.map((srv) => (
              <div
                key={srv.id}
                className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-150/50 dark:border-slate-800 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <span className="text-4xl mb-4 block">{srv.icon}</span>
                  <h3 className="text-lg font-bold text-slate-950 dark:text-white mb-2">{srv.title}</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">{srv.desc}</p>
                </div>
                <div className="pt-6 border-t border-slate-100 dark:border-slate-800/80 mt-6 flex justify-between items-center text-xs">
                  <span className="text-blue-600 dark:text-blue-400 font-bold">100% Verified</span>
                  <Link to="/services" className="text-slate-500 hover:text-blue-600 font-semibold flex items-center gap-0.5">
                    View Benefits <ChevronRight size={12} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 text-slate-700 dark:text-slate-200 font-bold rounded-2xl text-sm shadow-sm hover:shadow-md hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all"
              id="home-services-viewall"
            >
              Explore All Services & Stock Checker
            </Link>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="py-20 bg-white dark:bg-slate-950 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest block">The Kumar Promise</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Why Residents of Belaganj Choose Us
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              We stand apart through our strict quality benchmarks and dedication to immediate healthcare support.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex gap-4 p-4 rounded-2xl bg-blue-50/40 dark:bg-blue-950/10 border border-blue-100/30">
                <span className="text-xl bg-blue-100 dark:bg-blue-950/40 w-10 h-10 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">🛡️</span>
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm">100% Genuine, Verified Sourcing</h4>
                  <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">We source directly from licensed pharmaceutical distributors and manufacturers of repute (Cipla, Sun Pharma, Alkem).</p>
                </div>
              </div>

              <div className="flex gap-4 p-4 rounded-2xl bg-blue-50/40 dark:bg-blue-950/10 border border-blue-100/30">
                <span className="text-xl bg-blue-100 dark:bg-blue-950/40 w-10 h-10 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">🌡️</span>
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm">Strict Cold Chain Standard</h4>
                  <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">Insulin, vaccines, and certain pediatric drops are continuously maintained under strict refrigeration to prevent therapeutic loss.</p>
                </div>
              </div>

              <div className="flex gap-4 p-4 rounded-2xl bg-blue-50/40 dark:bg-blue-950/10 border border-blue-100/30">
                <span className="text-xl bg-blue-100 dark:bg-blue-950/40 w-10 h-10 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">👩‍⚕️</span>
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm">Experienced Pharmacist Consultation</h4>
                  <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">Get precise answers on dosage, timing, drug interactions, and lifestyle guidelines directly from our on-duty team.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="bg-slate-900 text-white rounded-3xl p-8 shadow-2xl border border-slate-800 relative overflow-hidden">
              <div className="absolute top-0 right-0 -mr-12 -mt-12 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl"></div>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-blue-400">
                <Award /> Certified Operations
              </h3>
              <p className="text-slate-400 text-xs leading-relaxed mb-6">
                Kumar Medical holds active drug licenses in Bihar. We strictly adhere to Drugs & Cosmetics Rules to protect your health.
              </p>
              
              <div className="space-y-4">
                <div className="flex justify-between text-xs border-b border-slate-850 pb-2">
                  <span className="text-slate-400">Licensed By</span>
                  <span className="text-white font-semibold">Drug Control Adm, Bihar</span>
                </div>
                <div className="flex justify-between text-xs border-b border-slate-850 pb-2">
                  <span className="text-slate-400">Stock Verification</span>
                  <span className="text-white font-semibold">Synced Every 12 hrs</span>
                </div>
                <div className="flex justify-between text-xs border-b border-slate-850 pb-2">
                  <span className="text-slate-400">Delivery Radius</span>
                  <span className="text-white font-semibold">10 km (Belaganj Area)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURED PRODUCTS */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/40 px-4 sm:px-6 lg:px-8 border-y border-slate-100 dark:border-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest block">Popular Wellness Supplies</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Common High-Demand Essentials
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              Instantly order these regular healthcare items on WhatsApp.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularProducts.map((prod, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-150 dark:border-slate-800 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 inline-block mb-3">
                    {prod.tag}
                  </span>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1">{prod.name}</h3>
                  <span className="text-xs text-slate-400 font-mono block mb-2">By {prod.brand}</span>
                  <p className="text-slate-500 dark:text-slate-400 text-xs leading-snug">{prod.desc}</p>
                </div>
                
                <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase font-bold">MRP Approx</span>
                    <span className="text-blue-600 dark:text-blue-400 font-bold">₹{prod.mrp.toFixed(2)}</span>
                  </div>
                  <a
                    href={`https://wa.me/919572961483?text=Hello%20Kumar%20Medical,%20I%20want%20to%20order%20the%20medicine:%20${encodeURIComponent(prod.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-blue-50 hover:bg-blue-600 text-blue-600 hover:text-white transition-all border border-blue-100 dark:border-blue-950/40"
                    id={`btn-order-prod-${idx}`}
                  >
                    <MessageSquare size={16} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CUSTOMER REVIEWS PREVIEW */}
      <section className="py-20 bg-white dark:bg-slate-950 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest block">Patient Testimonials</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Verified Feedback from Belaganj
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              We care about every prescription and customer review. Here is what local residents say about Kumar Medical.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                text: "The best medical store in Belaganj. Kumar Medical always has the medicines that other stores run out of. They are polite and even order specific medicines if you give them 1-2 days advance notice.",
                author: "Rajesh Kumar Yadav",
                loc: "Belaganj Bazaar",
                rating: 5
              },
              {
                text: "I ordered my mother's diabetes medicines via WhatsApp. The process was so easy! I just sent the photo of the prescription and they had it ready and delivered to my home near the station within an hour.",
                author: "Amit Sen",
                loc: "Near Belaganj Railway Station",
                rating: 5
              },
              {
                text: "Highly professional service. They maintain a refrigerator for insulin, which is hard to find in rural blocks. Trustworthy and genuine pricing always.",
                author: "Dr. S. P. Verma",
                loc: "Local Practitioner, Belaganj",
                rating: 5
              }
            ].map((rev, idx) => (
              <div
                key={idx}
                className="bg-slate-50 dark:bg-slate-900/50 p-6 sm:p-8 rounded-3xl border border-slate-150/50 dark:border-slate-800 shadow-sm relative flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-0.5 text-amber-500 mb-4">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} size={14} className="fill-current" />
                    ))}
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed italic">
                    "{rev.text}"
                  </p>
                </div>
                <div className="pt-5 mt-5 border-t border-slate-150 dark:border-slate-800/80">
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">{rev.author}</h4>
                  <span className="text-[10px] text-slate-400 font-semibold block uppercase tracking-wider">{rev.loc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ PREVIEW */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/40 px-4 sm:px-6 lg:px-8 border-t border-slate-100 dark:border-slate-900">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 space-y-3">
            <span className="text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest block">Clear Answers</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "How do I order medicines using WhatsApp?",
                a: "Simply take a clear photo of your valid doctor prescription and send it to us on +91 95729 61483. Include your delivery address and name. Our certified pharmacist will verify the list, calculate the total price, and coordinate delivery or pickup."
              },
              {
                q: "Is a prescription mandatory for all medicines?",
                a: "A valid prescription signed by a registered medical practitioner is mandatory for Schedule H, H1, and G prescription medications (antibiotics, cardiac medicines, psychiatric drugs, etc.). General OTC medications (pain relievers, antacids, vitamins) do not require a prescription."
              },
              {
                q: "Do you deliver medicines in nearby rural villages?",
                a: "Yes, we provide swift local home delivery across Belaganj market and nearby villages within a 10 km radius. Delivery times might vary depending on road conditions and distance."
              }
            ].map((faq, idx) => (
              <details
                key={idx}
                className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-150 dark:border-slate-800/80 p-5 shadow-sm transition-all duration-300 [&_summary::-webkit-details-marker]:hidden"
                id={`details-faq-${idx}`}
              >
                <summary className="flex items-center justify-between cursor-pointer list-none focus:outline-none">
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
                    <HelpCircle size={15} className="text-blue-500" />
                    {faq.q}
                  </h4>
                  <span className="text-slate-400 transition group-open:rotate-180">
                    ▼
                  </span>
                </summary>
                <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed mt-3 border-t border-slate-100 dark:border-slate-800/80 pt-3">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 font-bold hover:underline text-sm"
              id="home-faq-more"
            >
              Have other questions? View Contact Info <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. HIGH-IMPACT CONTACT CTA */}
      <section className="py-16 bg-blue-950 text-white px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 -ml-24 -mt-24 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 max-w-3xl mx-auto space-y-6">
          <Heart className="mx-auto text-blue-400 fill-blue-500/20 animate-bounce" size={40} />
          <h2 className="text-2xl sm:text-3xl font-black">Need Medicines Urgently?</h2>
          <p className="text-blue-100/80 text-sm max-w-xl mx-auto">
            Don't stand in line. Send your prescription photo to our active WhatsApp hotline, and we will package your medications with absolute priority.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <a
              href="https://wa.me/919572961483?text=Hello%20Kumar%20Medical,%20I%20have%20an%20urgent%20medicine%20requirement."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-bold shadow-md transition-all text-sm flex items-center justify-center gap-2"
              id="cta-btn-wa"
            >
              <MessageSquare size={16} /> Order On WhatsApp (9572961483)
            </a>
            <a
              href="tel:9572961483"
              className="px-6 py-3.5 bg-white/5 hover:bg-white/10 text-white rounded-xl font-bold border border-white/10 transition-all text-sm flex items-center justify-center gap-2"
              id="cta-btn-call"
            >
              <Phone size={16} className="text-blue-400" /> Call Pharmacist Directly
            </a>
          </div>
        </div>
      </section>

      {/* 9. LATEST HEALTH TIPS PREVIEW */}
      <section className="py-20 bg-white dark:bg-slate-950 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest block">Wellness Advice</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Essential Health & Wellness Tips
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              Read simple, verified insights curated by our certified pharmaceutical experts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Staying Hydrated: The ORS Balance',
                desc: 'During hot summers in Bihar, dehydration is common. WHO-approved ORS (Oral Rehydration Salts) restores vital sodium-potassium balances better than normal water or sugary drinks.',
                author: 'Dr. Kumar, RPh',
                read: '3 min read',
                tag: 'Hydration'
              },
              {
                title: 'The Danger of Antibiotic Self-Medication',
                desc: 'Never take antibiotics (e.g. Amoxicillin, Azithromycin) for common cold or viral fevers. It builds clinical drug resistance and renders critical infections untreatable in the future.',
                author: 'Staff Pharmacist',
                read: '5 min read',
                tag: 'Safe Dosage'
              },
              {
                title: 'Maintaining Vitamin D & Calcium Health',
                desc: 'Bone fatigue is common post-30s. Regular calcium combined with Vitamin D3 absorption prevents long-term joint pain and osteoporosis. Consult our team for certified supplements.',
                author: 'Dr. Kumar, RPh',
                read: '4 min read',
                tag: 'Supplements'
              }
            ].map((tip, idx) => (
              <div
                key={idx}
                className="bg-slate-50/50 dark:bg-slate-900/30 rounded-3xl p-6 sm:p-8 border border-slate-150 dark:border-slate-800/60 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-400 inline-block mb-4">
                    {tip.tag}
                  </span>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base mb-2 hover:text-blue-600 transition-colors cursor-pointer">
                    {tip.title}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed mb-4">
                    {tip.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between text-xs font-semibold text-slate-400 font-mono">
                  <span>{tip.author}</span>
                  <span>{tip.read}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. NEWSLETTER */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/20 border-t border-slate-100 dark:border-slate-900 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-blue-900 to-indigo-950 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden text-center">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550572017-edd951b55104?q=80&w=1000')] bg-cover bg-center opacity-5"></div>
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <span className="text-blue-400 text-xs font-bold uppercase tracking-widest block">Get Regular Updates</span>
            <h2 className="text-2xl sm:text-3xl font-black">Subscribe to Wellness Alerts</h2>
            <p className="text-blue-100/80 text-xs leading-relaxed">
              Stay updated on medicine stock availability, special medicine discounts, health camp timings, and professional medical tips directly in your inbox.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert('Thank you for subscribing to Kumar Medical wellness updates!');
              }}
              className="flex flex-col sm:flex-row gap-3 pt-4 max-w-md mx-auto"
              id="newsletter-form"
            >
              <input
                type="email"
                placeholder="Enter your email address"
                required
                className="flex-grow px-5 py-3.5 bg-white/10 backdrop-blur-md rounded-xl text-white placeholder-slate-300 border border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
                id="newsletter-email"
              />
              <button
                type="submit"
                className="px-6 py-3.5 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-bold shadow-md transition-all text-sm whitespace-nowrap"
                id="newsletter-submit"
              >
                Subscribe Now
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
