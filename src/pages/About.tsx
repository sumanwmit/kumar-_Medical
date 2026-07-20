import { motion } from 'motion/react';
import { ShieldCheck, Target, Heart, Award, CheckCircle2, History, UserCheck, Milestone, Sparkles } from 'lucide-react';

const values = [
  { title: 'Absolute Authenticity', desc: 'We source exclusively from licensed global and national pharma brands. Zero chance of fake or sub-par formulation.', icon: '🛡️' },
  { title: 'Empathy-First Counseling', desc: 'We take the time to explain medicine timings, generic alternatives, side effects, and storage guidelines.', icon: '❤️' },
  { title: 'Cold-Chain Integrity', desc: 'Certain therapeutics like insulin lose efficacy if warmed. We maintain zero-interruption power backup refrigeration.', icon: '❄️' },
  { title: 'Local Accountability', desc: 'As proud citizens of Belaganj, we consider our customers neighbors and family. We serve with ethical clinical boundaries.', icon: '🤝' }
];

const timelineEvents = [
  { year: '2011', title: 'The Genesis', desc: 'Kumar Medical was established as a humble pharmacy counter near Belaganj Market to supply essential antibiotics and fever pills.' },
  { year: '2015', title: 'Cold-Chain Adoption', desc: 'Introduced the first professional medical refrigeration unit in Belaganj block to store life-saving insulin and pediatric vaccines.' },
  { year: '2019', title: 'Expansion & Diagnostics', desc: 'Expanded store layout to include standard clinical blood pressure, glucose, and oxygen monitoring supplies.' },
  { year: '2023', title: 'Digital WhatsApp Integration', desc: 'Launched direct WhatsApp prescription ordering and local express delivery, catering to the elderly and remote villages.' },
  { year: '2026', title: 'Online Inventory Sync', desc: 'Implemented the search stock system, enabling residents to check stock instantly on any device.' }
];

export default function About() {
  return (
    <div className="pt-8 pb-20">
      
      {/* 1. Header Hero */}
      <section className="bg-gradient-to-b from-slate-900 to-slate-950 text-white py-16 sm:py-24 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden rounded-3xl max-w-7xl mx-auto mb-16">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1586015555751-63bb77f4322a?q=80&w=1200')] bg-cover bg-center opacity-5 mix-blend-overlay"></div>
        <div className="relative z-10 max-w-3xl mx-auto space-y-4">
          <span className="text-blue-400 text-xs font-bold uppercase tracking-widest block">About Kumar Medical</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Guarding the Health of <br />
            <span className="bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent">
              Belaganj for Over 15 Years
            </span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Founded on ethical pharmaceutical practices, we ensure safe medicine storage, verified sourcing, and compassionate guidance.
          </p>
        </div>
      </section>

      {/* 2. Business Story & Owner Message */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-800 dark:bg-blue-950/40 dark:text-blue-400 border border-blue-200 text-xs font-semibold">
              <History size={12} /> Established 2011
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white tracking-tight">
              Our Journey: From a Small Counter to Belaganj's Health Lifeline
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
              Before 2011, residents of Belaganj block and nearby villages in Gaya district often had to travel to Gaya town or Jehanabad for critical, life-saving medicines and specialized pediatric formulas. This delay was not only inconvenient but often dangerous during health emergencies.
            </p>
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
              Seeing this local gap, <strong>Kumar Medical</strong> was established on the main Patna-Gaya Highway. Our core vow was simple: *Provide authentic, certified, and critical drugs directly to the community, without delay.*
            </p>
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
              Over the last decade and a half, we have expanded our inventory to stock thousands of registered pharmaceuticals, baby formulas, surgical accessories, wellness supplements, and advanced chronic disease medicines. By strictly maintaining clinical refrigerator cold chains, we have preserved vaccine and insulin integrity for thousands of patients.
            </p>
          </div>

          <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-8 -mt-8 w-24 h-24 bg-blue-500/10 rounded-full blur-xl"></div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-400 flex items-center justify-center text-white text-lg font-bold">
                KM
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 dark:text-white text-base">Dr. S. Kumar, RPh</h3>
                <span className="text-xs text-blue-600 dark:text-blue-400 font-bold block uppercase tracking-wide">Proprietor & Chief Pharmacist</span>
              </div>
            </div>
            <blockquote className="text-slate-600 dark:text-slate-300 text-xs italic leading-relaxed mb-4">
              "A pharmacy is not a business of sellables; it is a clinical trust. When a mother hands me a prescription, she expects that the medicine package is genuine and stored at the correct temperatures to work. At Kumar Medical, we have spent 15 years honoring that trust. We look forward to serving Belaganj with even better digital services."
            </blockquote>
            <div className="border-t border-slate-100 dark:border-slate-800/80 pt-4 text-xs flex justify-between items-center text-slate-400">
              <span className="flex items-center gap-1"><UserCheck size={12} /> Certified License Holder</span>
              <span className="font-bold text-slate-600 dark:text-slate-400">Gaya, Bihar</span>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Mission, Vision & Core Values */}
      <section className="py-20 bg-slate-100/50 dark:bg-slate-900/30 border-y border-slate-150 dark:border-slate-800/60 mb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-150/40 dark:border-slate-800 shadow-md">
              <span className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-6">
                <Target size={24} />
              </span>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Our Core Mission</h3>
              <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">
                To simplify and safe-guard medicine availability for every home in Belaganj and nearby sectors. We aim to achieve 100% drug access, remove counterfeit drug penetration, and provide free, certified guidance on chronic healthcare regimens.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-150/40 dark:border-slate-800 shadow-md">
              <span className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-6">
                <Heart size={24} />
              </span>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Our Vision</h3>
              <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">
                To transform Belaganj's pharmaceutical landscape into a digitally integrated ecosystem. We envision a community where no critical patient has to wait or travel for medications, backed by live inventory verification and prompt doorstep delivery.
              </p>
            </div>
          </div>

          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest block">The Kumar Values</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">Our Ethical Foundations</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-150 dark:border-slate-800 shadow-sm">
                <span className="text-3xl mb-3 block">{v.icon}</span>
                <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-1.5">{v.title}</h4>
                <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. Timeline Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center mb-12">
          <span className="text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest block"><Milestone size={14} className="inline mr-1" /> Milestones</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">Our Store Timeline</h2>
        </div>

        <div className="relative border-l border-blue-200 dark:border-blue-900 ml-4 md:ml-32 py-4 space-y-12">
          {timelineEvents.map((ev, idx) => (
            <div key={idx} className="relative pl-6">
              {/* Year label for desktop */}
              <div className="hidden md:block absolute -left-32 top-0 text-right w-24">
                <span className="text-base font-black text-slate-900 dark:text-blue-400 font-mono">{ev.year}</span>
                <span className="block text-[9px] uppercase font-bold tracking-widest text-slate-400">Milestone</span>
              </div>
              
              {/* Icon Marker */}
              <span className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-blue-500 border-2 border-white dark:border-slate-950"></span>
              
              <div>
                <span className="md:hidden text-xs font-black text-blue-500 font-mono uppercase block mb-1">{ev.year}</span>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  {ev.title}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed mt-1">{ev.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Achievements & Store Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-800 relative overflow-hidden">
          <div className="absolute bottom-0 right-0 -mb-24 -mr-24 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-blue-400 text-xs font-bold uppercase tracking-widest block flex items-center gap-1">
                <Award size={14} /> Local Certifications & Audits
              </span>
              <h2 className="text-2xl sm:text-3xl font-black">Fully Licensed & Complaint Store</h2>
              <p className="text-slate-400 text-xs leading-relaxed">
                Kumar Medical holds a permanent registration license issued under the Drugs and Cosmetics Act (1940) of India. We undergo quarterly drug control audits to ensure medicine batches are authentic, clean, and stored within authorized therapeutic guidelines.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-blue-400" />
                  <span>Licensed Retail Pharmacy Counter</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-blue-400" />
                  <span>Verified Retail Pharmacist Registry</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-blue-400" />
                  <span>Valid GSTIN Billing Compliance</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-blue-400" />
                  <span>Strict Drug Recall Protocol Ready</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="p-5 bg-white/5 rounded-2xl border border-white/10 text-center">
                <span className="text-3xl font-black text-blue-400 block">10k+</span>
                <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-widest mt-1 block">Happy Clients</span>
              </div>
              <div className="p-5 bg-white/5 rounded-2xl border border-white/10 text-center">
                <span className="text-3xl font-black text-blue-400 block">1,500+</span>
                <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-widest mt-1 block">Stocks Synced</span>
              </div>
              <div className="p-5 bg-white/5 rounded-2xl border border-white/10 text-center">
                <span className="text-3xl font-black text-blue-400 block">100%</span>
                <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-widest mt-1 block">Genuine Vow</span>
              </div>
              <div className="p-5 bg-white/5 rounded-2xl border border-white/10 text-center">
                <span className="text-3xl font-black text-blue-400 block">7 Days</span>
                <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-widest mt-1 block">Store Support</span>
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
