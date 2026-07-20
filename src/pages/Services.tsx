import { useNavigate } from 'react-router-dom';
import { ShieldAlert, HeartPulse, ShieldCheck, Stethoscope, Baby, Smile, Heart, CheckCircle, ArrowRight } from 'lucide-react';
import MedicineStockChecker from '../components/MedicineStockChecker';

const serviceCategories = [
  {
    title: 'Prescription Medicines',
    desc: 'Authorized clinical dispensing of highly critical drugs for chronic diseases like diabetes, hypertension, cardiac ailments, and asthma.',
    benefits: [
      '100% authenticated brand batches sourced directly from licensed labs.',
      'Continuous storage under specified temperatures (cold-chain preservation).',
      'Generic drug guidance from certified on-duty pharmacists to help save costs.'
    ],
    ctaText: 'Send Prescription to Order',
    ctaLink: 'https://wa.me/919572961483?text=Hello%20Kumar%20Medical,%20I%20want%20to%20order%20Prescription%20Medicines.',
    icon: '📜',
    color: 'emerald'
  },
  {
    title: 'OTC Medicines',
    desc: 'Immediate, off-the-counter medication access for common alignments like cold, cough, seasonal fevers, acidity, pain, and headaches.',
    benefits: [
      'Safe, certified pills and syrups immediately in stock.',
      'Clear, custom pharmacist explanation on proper safe dosage and timings.',
      'Wide choice of trusted brands like Dolo, Crocin, Combiflam, and Eno.'
    ],
    ctaText: 'Order OTC Medicines',
    ctaLink: 'https://wa.me/919572961483?text=Hello%20Kumar%20Medical,%20I%20want%20to%20order%20OTC%20medicines.',
    icon: '💊',
    color: 'teal'
  },
  {
    title: 'Health Supplements & Nutrition',
    desc: 'Immunity boosters, dietary proteins, therapeutic multivitamins, cod liver capsules, and daily mineral formulations.',
    benefits: [
      'Nutritional supplements certified by FSSAI for ultimate ingredient purity.',
      'Specific age-appropriate vitamin recommendations (children, adults, seniors).',
      'Top tier brands: Horlicks, Ensure, Revital, Becosules, Shelcal.'
    ],
    ctaText: 'Inquire Nutrition Supplements',
    ctaLink: 'https://wa.me/919572961483?text=Hello%20Kumar%20Medical,%20I%20am%20inquiring%20about%20health%20supplements.',
    icon: '🍊',
    color: 'blue'
  },
  {
    title: 'Baby Care & Nutrition',
    desc: 'Safe pediatric formulas, certified baby supplements, hypoallergenic baby skin lotions, diaper rash ointments, and organic diapers.',
    benefits: [
      'Genuine baby food formulas (Lactogen, Cerelac) kept in perfectly dry shelves.',
      '100% skin-safe, dermatologically validated lotions and soap formulations.',
      'Brands you trust: Himalaya Baby, Johnson’s Baby, Pampers, Nestle.'
    ],
    ctaText: 'Order Baby Care Products',
    ctaLink: 'https://wa.me/919572961483?text=Hello%20Kumar%20Medical,%20I%20want%2520to%20order%20Baby%20Care%20items.',
    icon: '🍼',
    color: 'purple'
  },
  {
    title: 'Health Devices & Medical Equipment',
    desc: 'Clinical-grade diagnostic appliances for continuous home monitoring of vital statistics.',
    benefits: [
      'Accurate automatic Blood Pressure monitors, glucometers, and oximeters.',
      'Nebulizers for breathing distress, vaporizers, and clinical digital thermometers.',
      '1-Year brand warranty support and setup guidance at the counter.'
    ],
    ctaText: 'Order Medical Devices',
    ctaLink: 'https://wa.me/919572961483?text=Hello%20Kumar%20Medical,%20I%20need%20to%20buy%20medical%20devices.',
    icon: '🩺',
    color: 'indigo'
  },
  {
    title: 'Home Care & Surgical Supplies',
    desc: 'Adhesive bandages, antiseptic solutions, sterile cotton rolls, gauges, surgical gloves, syringes, and support binders.',
    benefits: [
      'Pre-sterilized single-use syringes and clinical surgical tape.',
      'First-aid kit essentials fully stocked for household emergency readiness.',
      'Reliable brands: Dettol, Savlon, Band-Aid, Dr. Morepen, Crepe Bandages.'
    ],
    ctaText: 'Order First-Aid Supplies',
    ctaLink: 'https://wa.me/919572961483?text=Hello%20Kumar%20Medical,%20I%20am%20looking%20for%20first-aid%20or%20surgical%20supplies.',
    icon: '🩹',
    color: 'rose'
  }
];

export default function Services() {
  const navigate = useNavigate();

  const handleSelectMedicine = (medName: string) => {
    // Navigate directly to Contact and pass preselected medicine in state/search parameter so Contact page can pre-populate it!
    navigate(`/contact?med=${encodeURIComponent(medName)}`);
  };

  return (
    <div className="pt-8 pb-20">
      
      {/* 1. Header Hero */}
      <section className="bg-gradient-to-b from-slate-900 to-slate-950 text-white py-16 sm:py-24 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden rounded-3xl max-w-7xl mx-auto mb-16">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1200')] bg-cover bg-center opacity-5 mix-blend-overlay"></div>
        <div className="relative z-10 max-w-3xl mx-auto space-y-4">
          <span className="text-blue-400 text-xs font-bold uppercase tracking-widest block">Pharmacy Services & Stock</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Comprehensive Care & <br />
            <span className="bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent">
              Live Stock Search
            </span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Search our digital medicine shelves instantly and view benefit guides on all healthcare services.
          </p>
        </div>
      </section>

      {/* 2. Medicine Stock Checker Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24 scroll-mt-24" id="stock-checker">
        <div className="text-center mb-8">
          <span className="text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest block">Search Inventory</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            Medicine Availability Checker
          </h2>
        </div>
        {/* Passer select handler so clicking "Order" redirects to prefilled Contact/Order page */}
        <MedicineStockChecker onSelectMedicine={handleSelectMedicine} />
      </section>

      {/* 3. Detailed Services Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest block font-semibold">Our Medicine and Wellness Range</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            Detailed Service Categories
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Learn about the safety, origin, and specific guidelines for each product category we maintain in our Belaganj store.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {serviceCategories.map((srv, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-150 dark:border-slate-800 shadow-lg hover:shadow-xl transition-all flex flex-col justify-between"
              id={`service-card-${idx}`}
            >
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <span className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-950/40 text-3xl flex items-center justify-center shrink-0">
                    {srv.icon}
                  </span>
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white leading-tight">
                      {srv.title}
                    </h3>
                    <span className="text-[10px] text-blue-600 dark:text-blue-400 font-bold uppercase tracking-widest block mt-0.5">Verified Category</span>
                  </div>
                </div>

                <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed mb-6">
                  {srv.desc}
                </p>

                <div className="space-y-3.5 mb-6">
                  <h4 className="text-xs font-extrabold uppercase text-slate-400 tracking-wider">Clinical Benefits</h4>
                  {srv.benefits.map((ben, bIdx) => (
                    <div key={bIdx} className="flex gap-2 text-xs">
                      <CheckCircle size={14} className="text-blue-500 shrink-0 mt-0.5" />
                      <p className="text-slate-500 dark:text-slate-400 leading-normal">{ben}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 dark:border-slate-800/80 mt-6">
                <a
                  href={srv.ctaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-md shadow-blue-600/10"
                  id={`btn-service-cta-${idx}`}
                >
                  {srv.ctaText} <ArrowRight size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Quality Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="bg-gradient-to-br from-blue-950 to-slate-950 rounded-3xl p-8 sm:p-12 text-center text-white border border-blue-900/30 relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="max-w-2xl mx-auto space-y-4 relative z-10">
            <span className="text-blue-400 text-xs font-bold uppercase tracking-widest block">Safe Storage Certification</span>
            <h3 className="text-xl sm:text-2xl font-black">Proper Storage and Fresh Expiries Vow</h3>
            <p className="text-blue-100/70 text-xs leading-relaxed">
              We monitor batch expiry dates weekly. Any batch within 3 months of expiry is automatically removed from active inventory. Every drug refrigerator is connected to continuous battery back-up inverter systems to prevent heat exposure of insulin and probiotics.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
