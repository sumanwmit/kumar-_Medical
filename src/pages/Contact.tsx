import { useState, useEffect, useRef, FormEvent, DragEvent, ChangeEvent } from 'react';
import { useLocation } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, MessageSquare, Compass, Send, CheckCircle, Upload, File, X, AlertCircle } from 'lucide-react';

export default function Contact() {
  const location = useLocation();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // States for standard contact form
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSuccess, setContactSuccess] = useState(false);

  // States for WhatsApp Medicine Order Form
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [medicineName, setMedicineName] = useState('');
  const [medicineQty, setMedicineQty] = useState('1');
  const [deliveryOption, setDeliveryOption] = useState('Self-Pickup');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [preferredTime, setPreferredTime] = useState('Morning (08:00 AM - 12:00 PM)');
  const [additionalNotes, setAdditionalNotes] = useState('');
  
  // Drag and drop states for prescription
  const [prescriptionFile, setPrescriptionFile] = useState<File | null>(null);
  const [isDragActive, setIsDragActive] = useState(false);

  // Read pre-filled medicine from search query (?med=xxx)
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const medParam = queryParams.get('med');
    if (medParam) {
      setMedicineName(decodeURIComponent(medParam));
      // Scroll to the order form smoothly after a tiny timeout
      const orderFormElement = document.getElementById('whatsapp-order-form');
      if (orderFormElement) {
        setTimeout(() => {
          orderFormElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 150);
      }
    }
  }, [location.search]);

  // Standard Contact Form Handler
  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    setContactSuccess(true);
    setContactName('');
    setContactEmail('');
    setContactMessage('');
    setTimeout(() => setContactSuccess(false), 5000);
  };

  // Drag and Drop Handlers
  const handleDrag = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      // Simple validation for images/PDFs
      const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
      if (allowedTypes.includes(file.type)) {
        setPrescriptionFile(file);
      } else {
        alert('Please upload a valid prescription file (JPG, PNG, WEBP or PDF).');
      }
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPrescriptionFile(e.target.files[0]);
    }
  };

  const handleRemoveFile = () => {
    setPrescriptionFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // WhatsApp Medicine Order Submit Formatter
  const handleWhatsAppOrder = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone || !medicineName || !medicineQty) {
      alert('Please fill out all mandatory fields.');
      return;
    }

    const businessPhone = "919572961483"; // International format for +919572961483
    
    // Format message matching requested template
    const messageTemplate = `Hello Kumar Medical
*Medicine Order Request*

*Customer Name:* ${customerName}
*Phone:* ${customerPhone}
*Email:* ${customerEmail || 'Not Provided'}
*Medicine Name:* ${medicineName}
*Quantity:* ${medicineQty}
*Prescription:* ${prescriptionFile ? `Attached (${prescriptionFile.name})` : 'No file attached - bringing physical prescription'}
*Delivery Option:* ${deliveryOption}
${deliveryOption === 'Home Delivery' ? `*Delivery Address:* ${deliveryAddress}\n` : ''}*Preferred Delivery/Pickup Time:* ${preferredTime}
*Notes:* ${additionalNotes || 'None'}`;

    const encodedMessage = encodeURIComponent(messageTemplate);
    const whatsappUrl = `https://wa.me/${businessPhone}?text=${encodedMessage}`;
    
    // Open in new tab
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="pt-8 pb-20">
      
      {/* 1. Header Hero */}
      <section className="bg-gradient-to-b from-slate-900 to-slate-950 text-white py-16 sm:py-24 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden rounded-3xl max-w-7xl mx-auto mb-16">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1200')] bg-cover bg-center opacity-5 mix-blend-overlay"></div>
        <div className="relative z-10 max-w-3xl mx-auto space-y-4">
          <span className="text-blue-400 text-xs font-bold uppercase tracking-widest block">Get in Touch</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Contact & WhatsApp <br />
            <span className="bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent">
              Medicine Ordering
            </span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Upload your prescription to order medicines directly, or submit a query to our customer support.
          </p>
        </div>
      </section>

      {/* 2. Business Info & Google Map */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Business Info Column */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <span className="text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest block">Store Locator</span>
                <h2 className="text-2xl font-extrabold text-slate-950 dark:text-white mt-1">
                  Visit Our Store
                </h2>
                <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed mt-1">
                  Our offline counter is easily accessible directly on the Patna-Gaya National Highway.
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex gap-3">
                  <MapPin className="text-blue-500 shrink-0 mt-0.5" size={18} />
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">Physical Address</h4>
                    <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5 leading-relaxed">
                      XX8G+M87, Patna-Gaya Hwy (NH-22), Belaganj Market, Near Railway Station, Belaganj, Bihar 804403
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Clock className="text-blue-500 shrink-0 mt-0.5" size={18} />
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">Working Hours</h4>
                    <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">
                      Open 7 Days: 08:00 AM - 10:00 PM
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Phone className="text-blue-500 shrink-0 mt-0.5" size={18} />
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">Call Center / Support</h4>
                    <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">
                      +91 95729 61483
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Mail className="text-blue-500 shrink-0 mt-0.5" size={18} />
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">Email Inbox</h4>
                    <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5 font-mono">
                      kumar.medical.belaganj@gmail.com
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-md border border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-blue-400 font-mono font-bold uppercase tracking-widest block">Direct Call Ready</span>
                <p className="font-extrabold text-base mt-1">+91 95729 61483</p>
              </div>
              <a
                href="tel:9572961483"
                className="px-5 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold shadow-md transition-all flex items-center gap-1.5"
                id="contact-call-btn"
              >
                <Phone size={13} /> Call Now
              </a>
            </div>
          </div>

          {/* Map Column */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800/80 rounded-3xl p-4 shadow-xl flex flex-col justify-between min-h-[350px]">
            <div className="rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800 h-64 relative">
              <iframe
                title="Kumar Medical Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3617.9737976867623!2d84.9751954!3d24.9329763!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f323c2800d14b3%3A0xe67be8fb1c6fb6ea!2sBelaganj%2C%20Bihar%20804403!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-full"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                id="contact-google-map"
              ></iframe>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 mt-4">
              <a
                href="https://www.google.com/maps?daddr=XX8G%2BM87,Belaganj,Bihar+804403"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3.5 bg-slate-900 hover:bg-slate-800 text-white text-center rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all border border-slate-800 shadow-md"
                id="contact-directions-btn"
              >
                <Compass size={14} /> Get Directions on Maps
              </a>
              <a
                href="https://wa.me/919572961483"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3.5 bg-blue-600 hover:bg-blue-700 text-white text-center rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-md"
                id="contact-whatsapp-btn"
              >
                <MessageSquare size={14} /> Connect on WhatsApp
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* 3. EXCLUSIVE FEATURE: WHATSAPP MEDICINE ORDER SECTION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-24 scroll-mt-24" id="whatsapp-order-form">
        <div className="bg-white dark:bg-slate-900 border border-blue-100 dark:border-blue-950 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          {/* Animated decorative background glow */}
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-36 h-36 bg-blue-500/10 rounded-full blur-2xl"></div>
          
          <div className="mb-8 text-center sm:text-left">
            <span className="text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest block">Priority Order Panel</span>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white mt-1">
              WhatsApp Medicine Order Form
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">
              Complete this form to generate a structured order template. Pressing "Order via WhatsApp" will open WhatsApp Web or your phone's WhatsApp app immediately with the text prefilled.
            </p>
          </div>

          <form onSubmit={handleWhatsAppOrder} className="space-y-6">
            
            {/* Customer Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wide">
                  Your Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Rajesh Kumar Yadav"
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-200 transition-all"
                  id="order-input-name"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wide">
                  WhatsApp Number <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="e.g. 9572961483"
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-200 transition-all"
                  id="order-input-phone"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wide">
                  Email Address <span className="text-slate-400">(Optional)</span>
                </label>
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="e.g. rajesh@gmail.com"
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-200 transition-all"
                  id="order-input-email"
                />
              </div>
            </div>

            {/* Medicine details */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
              <div className="md:col-span-3">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wide">
                  Medicine Name & Strength <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={medicineName}
                  onChange={(e) => setMedicineName(e.target.value)}
                  placeholder="e.g. Dolo 650, Calpol, Insulin Lantus, Metformin 500"
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-200 transition-all"
                  id="order-input-medname"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wide">
                  Total Quantity / Strips <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={medicineQty}
                  onChange={(e) => setMedicineQty(e.target.value)}
                  placeholder="e.g. 2 Strips, 1 Vial, 10 Tabs"
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-200 transition-all"
                  id="order-input-qty"
                />
              </div>
            </div>

            {/* Drag and Drop File Upload for Prescription */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
                Upload Doctor Prescription <span className="text-slate-400">(Required for scheduled drugs)</span>
              </label>
              
              <div
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all flex flex-col items-center justify-center min-h-[140px] ${
                  isDragActive
                    ? 'border-blue-500 bg-blue-50/40 dark:bg-blue-950/20'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/20 hover:bg-slate-100/50 dark:hover:bg-slate-900/40'
                }`}
                id="drop-zone-prescription"
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept=".jpg,.jpeg,.png,.webp,.pdf"
                  className="hidden"
                />
                
                {!prescriptionFile ? (
                  <div className="space-y-2">
                    <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto">
                      <Upload size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                        Drag & Drop your prescription here, or <span className="text-blue-600 dark:text-blue-400 underline">browse files</span>
                      </p>
                      <p className="text-[10px] text-slate-400 mt-1">
                        Supports: JPEG, PNG, WEBP, PDF (Max 5MB)
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-3 p-3 bg-white dark:bg-slate-950 rounded-xl border border-slate-150 dark:border-slate-850 shadow-sm max-w-sm mx-auto text-left relative z-10" onClick={(e) => e.stopPropagation()}>
                    <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                      <File size={16} />
                    </div>
                    <div className="flex-grow overflow-hidden pr-2">
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                        {prescriptionFile.name}
                      </p>
                      <p className="text-[10px] text-slate-400 font-mono">
                        {(prescriptionFile.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleRemoveFile}
                      className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
                      id="btn-remove-file"
                    >
                      <X size={14} />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Delivery Option & Preference Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wide">
                  Fulfillment Choice <span className="text-rose-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setDeliveryOption('Self-Pickup')}
                    className={`py-3 rounded-xl text-xs font-bold border transition-all ${
                      deliveryOption === 'Self-Pickup'
                        ? 'bg-slate-900 border-slate-900 text-white'
                        : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                    id="btn-delivery-pickup"
                  >
                    🚶 Store Pickup
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryOption('Home Delivery')}
                    className={`py-3 rounded-xl text-xs font-bold border transition-all ${
                      deliveryOption === 'Home Delivery'
                        ? 'bg-slate-900 border-slate-900 text-white'
                        : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                    id="btn-delivery-home"
                  >
                    🛵 Home Delivery
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wide">
                  Preferred Time Slot <span className="text-rose-500">*</span>
                </label>
                <select
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-200 transition-all"
                  id="order-select-time"
                >
                  <option>Morning (08:00 AM - 12:00 PM)</option>
                  <option>Afternoon (12:00 PM - 04:00 PM)</option>
                  <option>Evening (04:00 PM - 10:00 PM)</option>
                </select>
              </div>
            </div>

            {/* Delivery address input conditional */}
            {deliveryOption === 'Home Delivery' && (
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wide">
                  Delivery Address in Belaganj Area <span className="text-rose-500">*</span>
                </label>
                <textarea
                  required
                  rows={2}
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder="Please enter your complete doorstep address with local landmark..."
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-200 transition-all"
                  id="order-textarea-address"
                ></textarea>
              </div>
            )}

            {/* Additional notes */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wide">
                Additional Delivery Notes / Substitute Preferences
              </label>
              <textarea
                rows={2}
                value={additionalNotes}
                onChange={(e) => setAdditionalNotes(e.target.value)}
                placeholder="Write specific requests (e.g., 'If Calpol brand is not available, Micro Dolo is fine', 'deliver near government school')"
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-200 transition-all"
                id="order-textarea-notes"
              ></textarea>
            </div>

            {/* Buttons */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                className="flex-1 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-600/10 focus:outline-none"
                id="btn-order-submit-wa"
              >
                <MessageSquare size={16} /> Order via WhatsApp (Instant dispatch)
              </button>
              <a
                href="tel:9572961483"
                className="py-4 px-6 bg-slate-100 hover:bg-slate-200 dark:bg-slate-950 dark:hover:bg-slate-850 text-slate-800 dark:text-slate-200 text-center rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all"
                id="btn-order-submit-call"
              >
                <Phone size={14} /> Call Now
              </a>
            </div>

          </form>
        </div>
      </section>

      {/* 4. STANDARD CUSTOMER FEEDBACK / QUESTION CONTACT FORM */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-lg">
          <div className="mb-6">
            <span className="text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest block">Customer Support</span>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">
              General Inquiries & Feedback
            </h3>
            <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">
              Have feedback, complaints or custom institutional orders? Fill out the secure form below.
            </p>
          </div>

          {contactSuccess ? (
            <div className="p-6 bg-blue-50 dark:bg-blue-950/20 text-blue-800 dark:text-blue-400 rounded-2xl border border-blue-100 dark:border-blue-900/30 flex items-center gap-3">
              <CheckCircle size={20} className="shrink-0" />
              <div>
                <p className="text-xs font-bold">Query Submitted Successfully!</p>
                <p className="text-[10px] text-blue-600/80 dark:text-blue-400/80 mt-0.5">Thank you. Dr. Kumar and team will review and reply to your email address within 24 hours.</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="e.g. Ramesh Sah"
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950/30 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-200"
                    id="contact-form-name"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                    Your Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="e.g. ramesh@example.com"
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950/30 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-200"
                    id="contact-form-email"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Message / Question
                </label>
                <textarea
                  required
                  rows={4}
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder="Explain your inquiry in detail..."
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950/30 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-200"
                  id="contact-form-msg"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold shadow-md flex items-center justify-center gap-1.5 transition-all"
                id="contact-form-submit"
              >
                <Send size={12} /> Submit Query
              </button>
            </form>
          )}
        </div>
      </section>

    </div>
  );
}
