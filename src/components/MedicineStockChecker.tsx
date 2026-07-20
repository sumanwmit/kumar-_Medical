import { useState, useEffect } from 'react';
import { Search, AlertTriangle, CheckCircle2, XCircle, ShoppingBag, RefreshCw } from 'lucide-react';
import medicineStockData from '../data/medicineStock.json';

export interface Medicine {
  medicineName: string;
  brand: string;
  mrp: number;
  availableQuantity: number;
  expiry: string;
  status: 'Available' | 'Limited Stock' | 'Out of Stock';
}

// Separated service function for future API integration
export async function getMedicineStock(): Promise<Medicine[]> {
  // Simulating an API call for seamless future transition
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(medicineStockData as Medicine[]);
    }, 150);
  });
}

interface MedicineStockCheckerProps {
  onSelectMedicine?: (medicineName: string) => void;
}

export default function MedicineStockChecker({ onSelectMedicine }: MedicineStockCheckerProps) {
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getMedicineStock().then((data) => {
      if (active) {
        setMedicines(data);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const handleRefresh = async () => {
    setLoading(true);
    const data = await getMedicineStock();
    setMedicines(data);
    setLoading(false);
  };

  const filteredMedicines = medicines.filter((med) => {
    const matchesSearch =
      med.medicineName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      med.brand.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter =
      statusFilter === 'All' || med.status === statusFilter;

    return matchesSearch && matchesFilter;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Available':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800 dark:bg-green-950/40 dark:text-green-400 border border-green-200 dark:border-green-900/30">
            <CheckCircle2 size={13} /> Available
          </span>
        );
      case 'Limited Stock':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-400 border border-amber-200 dark:border-amber-900/30">
            <AlertTriangle size={13} /> Limited Stock
          </span>
        );
      case 'Out of Stock':
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-100 text-rose-800 dark:bg-rose-950/40 dark:text-rose-400 border border-rose-200 dark:border-rose-900/30">
            <XCircle size={13} /> Out of Stock
          </span>
        );
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-100 dark:border-slate-800/80">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">
            Real-time Medicine Inventory Checker
          </h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Search medicine availability instantly. Stock status is updated continuously by our pharmacists.
          </p>
        </div>
        <button
          onClick={handleRefresh}
          className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 dark:text-blue-400 dark:bg-blue-950/30 dark:hover:bg-blue-900/30 transition-all border border-blue-100 dark:border-blue-900/40"
          id="btn-inventory-refresh"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          Sync Live Stock
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="md:col-span-2 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search by Medicine Name, Generic Formula or Brand..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800/80 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 transition-all text-sm"
            id="input-inventory-search"
          />
        </div>

        <div className="flex gap-2">
          {['All', 'Available', 'Limited Stock', 'Out of Stock'].map((filter) => (
            <button
              key={filter}
              onClick={() => setStatusFilter(filter)}
              className={`flex-1 py-3 text-xs font-semibold rounded-2xl border transition-all ${
                statusFilter === filter
                  ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-600/20'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800/80 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/40'
              }`}
              id={`btn-filter-${filter.replace(/\s+/g, '-').toLowerCase()}`}
            >
              {filter === 'All' ? 'All Stocks' : filter}
            </button>
          ))}
        </div>
      </div>

      {/* Stock Table/List */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-16">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-4">Connecting to digital pharmacy shelves...</p>
        </div>
      ) : filteredMedicines.length > 0 ? (
        <div className="overflow-x-auto rounded-2xl border border-slate-150 dark:border-slate-800">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-950/40 text-slate-400 dark:text-slate-500 text-xs font-bold uppercase tracking-wider border-b border-slate-150 dark:border-slate-800/80">
                <th className="px-6 py-4">Medicine Details</th>
                <th className="px-6 py-4">Brand / Mfg</th>
                <th className="px-6 py-4">MRP (Est.)</th>
                <th className="px-6 py-4">Expiry</th>
                <th className="px-6 py-4">Status</th>
                {onSelectMedicine && <th className="px-6 py-4 text-right">Action</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-150 dark:divide-slate-800 text-sm">
              {filteredMedicines.map((med, idx) => (
                <tr
                  key={idx}
                  className="hover:bg-slate-50/50 dark:hover:bg-slate-900/30 transition-colors"
                >
                  <td className="px-6 py-5">
                    <div className="font-semibold text-slate-800 dark:text-slate-100">
                      {med.medicineName}
                    </div>
                  </td>
                  <td className="px-6 py-5 text-slate-600 dark:text-slate-400 font-medium">
                    {med.brand}
                  </td>
                  <td className="px-6 py-5 text-blue-600 dark:text-blue-400 font-bold">
                    ₹{med.mrp.toFixed(2)}
                  </td>
                  <td className="px-6 py-5 text-slate-500 dark:text-slate-400 font-mono text-xs">
                    {med.expiry}
                  </td>
                  <td className="px-6 py-5">
                    {getStatusBadge(med.status)}
                  </td>
                  {onSelectMedicine && (
                    <td className="px-6 py-5 text-right">
                      {med.status !== 'Out of Stock' ? (
                        <button
                          onClick={() => onSelectMedicine(med.medicineName)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 transition-colors shadow-sm"
                          id={`btn-order-direct-${idx}`}
                        >
                          <ShoppingBag size={12} />
                          Order
                        </button>
                      ) : (
                        <button
                          disabled
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-400 bg-slate-100 dark:bg-slate-800 dark:text-slate-600 cursor-not-allowed"
                          id={`btn-order-disabled-${idx}`}
                        >
                          Unavailable
                        </button>
                      )}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-12 bg-slate-50 dark:bg-slate-950/20 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800/80">
          <AlertTriangle className="mx-auto text-amber-500 mb-3 animate-pulse" size={32} />
          <h4 className="text-base font-bold text-slate-700 dark:text-slate-300">
            Medicine Not Found in Online Stock
          </h4>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 max-w-md mx-auto">
            We regularly update our shelves. Even if it's not listed here, we may have it at the store. Tap below to inquire via WhatsApp.
          </p>
          <a
            href="https://wa.me/919572961483?text=Hello%20Kumar%20Medical,%20I%20am%20looking%20for%20the%20medicine:"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold shadow-md transition-all"
            id="link-wa-notfound"
          >
            Inquire on WhatsApp
          </a>
        </div>
      )}
    </div>
  );
}
