import { useState, MouseEvent } from 'react';
import { ZoomIn, X, ChevronLeft, ChevronRight, Eye, Grid } from 'lucide-react';

interface GalleryItem {
  id: number;
  title: string;
  category: 'Front View' | 'Interior & Shelves' | 'Products' | 'Equipment';
  desc: string;
  imgUrl: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: 'Kumar Medical Store Front',
    category: 'Front View',
    desc: 'Located on the main Patna-Gaya Highway (NH-22) in Belaganj for easy vehicle parking and prescription drop-off.',
    imgUrl: 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?q=80&w=800'
  },
  {
    id: 2,
    title: 'Organized Prescription Shelves',
    category: 'Interior & Shelves',
    desc: 'Categorized A-Z shelves for rapid medication location and strict dispatch protocols.',
    imgUrl: 'https://images.unsplash.com/photo-1631549911918-958b3e400491?q=80&w=800'
  },
  {
    id: 3,
    title: 'Cold-Chain Refrigeration Hub',
    category: 'Interior & Shelves',
    desc: 'Continuous dual back-up refrigerator ensuring insulin, probiotics, and vaccines remain active.',
    imgUrl: 'https://images.unsplash.com/photo-1584036561566-baf241830990?q=80&w=800'
  },
  {
    id: 4,
    title: 'OTC Health Essentials Section',
    category: 'Products',
    desc: 'Everyday wellness supplies, digestive tablets, cough formulas, and common pain-relief ointments.',
    imgUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=800'
  },
  {
    id: 5,
    title: 'Home Diagnostic Devices Display',
    category: 'Equipment',
    desc: 'Certified automated blood pressure monitors, blood sugar glucometer units, and nebulizers.',
    imgUrl: 'https://images.unsplash.com/photo-1603398938378-e54eab446dde?q=80&w=800'
  },
  {
    id: 6,
    title: 'Mother & Infant Care Section',
    category: 'Products',
    desc: 'Safe certified pediatric milk formula powders, skin lotions, organic diapers, and baby supplements.',
    imgUrl: 'https://images.unsplash.com/photo-1515488042361-404e9250afef?q=80&w=800'
  },
  {
    id: 7,
    title: 'First Aid & Surgical Supplies',
    category: 'Equipment',
    desc: 'Surgical bandages, gauze pads, sterile syringes, clinical tapes, and antiseptic solutions.',
    imgUrl: 'https://images.unsplash.com/photo-1584036533827-49b0e4479979?q=80&w=800'
  },
  {
    id: 8,
    title: 'Customer Consulting Desk',
    category: 'Interior & Shelves',
    desc: 'Dedicated pharmacy counter where patients receive certified dosage counseling and generic checks.',
    imgUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800'
  }
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);

  const categories = ['All', 'Front View', 'Interior & Shelves', 'Products', 'Equipment'];

  const filteredItems = galleryItems.filter((item) => {
    return activeCategory === 'All' || item.category === activeCategory;
  });

  const handleOpenLightbox = (itemId: number) => {
    const index = galleryItems.findIndex((item) => item.id === itemId);
    setLightboxIndex(index);
    setIsZoomed(false);
  };

  const handleCloseLightbox = () => {
    setLightboxIndex(null);
    setIsZoomed(false);
  };

  const handlePrev = (e: MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      const prevIdx = lightboxIndex === 0 ? galleryItems.length - 1 : lightboxIndex - 1;
      setLightboxIndex(prevIdx);
      setIsZoomed(false);
    }
  };

  const handleNext = (e: MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      const nextIdx = lightboxIndex === galleryItems.length - 1 ? 0 : lightboxIndex + 1;
      setLightboxIndex(nextIdx);
      setIsZoomed(false);
    }
  };

  return (
    <div className="pt-8 pb-20">
      
      {/* 1. Header Hero */}
      <section className="bg-gradient-to-b from-slate-900 to-slate-950 text-white py-16 sm:py-24 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden rounded-3xl max-w-7xl mx-auto mb-16">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1631549911918-958b3e400491?q=80&w=1200')] bg-cover bg-center opacity-5 mix-blend-overlay"></div>
        <div className="relative z-10 max-w-3xl mx-auto space-y-4">
          <span className="text-blue-400 text-xs font-bold uppercase tracking-widest block">Store Showroom</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Our Store Gallery & <br />
            <span className="bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent">
              Clinical Shelves
            </span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Take a visual tour of our sanitized, highly organized pharmacy store located in Belaganj, Bihar.
          </p>
        </div>
      </section>

      {/* 2. Interactive Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex flex-wrap items-center justify-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-6">
          <span className="text-xs text-slate-400 font-bold uppercase tracking-wider mr-2 flex items-center gap-1">
            <Grid size={14} /> Filter:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all border ${
                activeCategory === cat
                  ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-600/10'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/40'
              }`}
              id={`btn-gallery-filter-${cat.replace(/\s+/g, '-').toLowerCase()}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* 3. Gallery Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => handleOpenLightbox(item.id)}
              className="group bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-150 dark:border-slate-800/80 shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between"
              id={`gallery-item-card-${item.id}`}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={item.imgUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white/25 backdrop-blur-md text-white flex items-center justify-center shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    <Eye size={20} />
                  </div>
                </div>
                <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-wider bg-slate-900/80 backdrop-blur-sm text-white uppercase">
                  {item.category}
                </span>
              </div>

              <div className="p-5">
                <h3 className="font-extrabold text-slate-900 dark:text-white text-sm tracking-tight mb-1">
                  {item.title}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed line-clamp-2">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          onClick={handleCloseLightbox}
          className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex flex-col justify-between p-4"
          id="lightbox-container"
        >
          {/* Header Controls */}
          <div className="flex justify-between items-center text-white py-4 max-w-7xl mx-auto w-full border-b border-white/10">
            <div>
              <span className="text-[10px] uppercase tracking-widest font-bold text-blue-400">
                {galleryItems[lightboxIndex].category}
              </span>
              <h3 className="font-extrabold text-base sm:text-lg">
                {galleryItems[lightboxIndex].title}
              </h3>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsZoomed(!isZoomed);
                }}
                className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors flex items-center gap-1.5 text-xs font-semibold"
                id="btn-lightbox-zoom"
              >
                <ZoomIn size={14} />
                {isZoomed ? 'Zoom Out' : 'Zoom In'}
              </button>
              <button
                onClick={handleCloseLightbox}
                className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors text-white"
                id="btn-lightbox-close"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Core Image Display with Navigation */}
          <div className="flex-grow flex items-center justify-between max-w-7xl mx-auto w-full relative">
            <button
              onClick={handlePrev}
              className="absolute left-4 z-10 w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 text-white flex items-center justify-center border border-white/10 transition-colors focus:outline-none"
              id="btn-lightbox-prev"
            >
              <ChevronLeft size={24} />
            </button>

            <div className="w-full h-full max-h-[60vh] flex items-center justify-center overflow-hidden p-4">
              <img
                src={galleryItems[lightboxIndex].imgUrl}
                alt={galleryItems[lightboxIndex].title}
                className={`max-w-full max-h-full rounded-2xl shadow-2xl border border-white/10 object-contain transition-transform duration-300 ${
                  isZoomed ? 'scale-150 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
                }`}
                onClick={(e) => {
                  e.stopPropagation();
                  setIsZoomed(!isZoomed);
                }}
              />
            </div>

            <button
              onClick={handleNext}
              className="absolute right-4 z-10 w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 text-white flex items-center justify-center border border-white/10 transition-colors focus:outline-none"
              id="btn-lightbox-next"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Footer Text */}
          <div className="text-center text-slate-400 text-xs py-4 max-w-3xl mx-auto w-full border-t border-white/10">
            <p className="leading-relaxed">
              {galleryItems[lightboxIndex].desc}
            </p>
            <span className="block mt-2 font-mono text-[10px] text-slate-500">
              Image {lightboxIndex + 1} of {galleryItems.length}
            </span>
          </div>
        </div>
      )}

    </div>
  );
}
