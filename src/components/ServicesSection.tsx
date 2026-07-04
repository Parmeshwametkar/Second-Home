import React, { useState } from 'react';
import { HomeService } from '../types';
import { Search, Sparkles, Star, Calendar, Clock, Check, Wallet, CheckCircle, Hammer, Shirt, Wifi, Scissors, Brush, HelpCircle, X } from 'lucide-react';

interface ServicesSectionProps {
  services: HomeService[];
  onBookService: (bookingData: any) => void;
}

export default function ServicesSection({ services, onBookService }: ServicesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Service booking states
  const [bookingService, setBookingService] = useState<HomeService | null>(null);
  const [serviceDate, setServiceDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('10:00 AM - 01:00 PM');
  const [payMethod, setPayMethod] = useState<'STRIPE' | 'WALLET'>('WALLET');

  const categories = [
    { id: 'All', label: 'All Services' },
    { id: 'Cleaning', label: 'Cleaning & Maids' },
    { id: 'Laundry', label: 'Laundry Express' },
    { id: 'AC Repair', label: 'AC & App Repair' },
    { id: 'WiFi', label: 'WiFi & Router Configuration' },
    { id: 'Salon', label: 'Salon At Home' }
  ];

  const filteredServices = services.filter((item) => {
    const matchesCategory = selectedCategory !== 'All' ? item.category === selectedCategory : true;
    const matchesSearch = searchQuery 
      ? item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
      : true;
    return matchesCategory && matchesSearch;
  });

  const handleConfirmServiceBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingService) return;
    if (!serviceDate) {
      alert('Please select a valid scheduled service date!');
      return;
    }
    onBookService({
      type: 'SERVICE',
      targetId: bookingService.id,
      targetName: bookingService.title,
      targetImage: bookingService.image,
      startDate: serviceDate,
      timeSlot,
      amount: bookingService.price,
      paymentMethod: payMethod
    });
    setBookingService(null);
    setServiceDate('');
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8" id="home-services-catalog">
      
      {/* Services Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-100 pb-6 mb-8">
        <div>
          <h2 className="font-sans text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl flex items-center gap-2">
            Professional Home Services <Sparkles className="h-5 w-5 text-blue-500" />
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Book top-tier on-demand professionals to clean, repair, style, or set up your Second Home.
          </p>
        </div>

        {/* Category search bar */}
        <div className="relative w-full md:w-80">
          <input
            type="text"
            placeholder="Search home services..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs rounded-lg border border-slate-200 bg-white pl-9 pr-3 py-2 text-slate-700 placeholder-slate-400 focus:border-blue-500 focus:outline-none"
          />
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
        </div>
      </div>

      {/* Categories filter tabs */}
      <div className="flex overflow-x-auto gap-2 pb-4 mb-6 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold shrink-0 transition-all ${
              selectedCategory === cat.id
                ? 'bg-blue-600 text-white shadow'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Services Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="services-grid-list">
        {filteredServices.map((service) => (
          <div
            key={service.id}
            className="group rounded-2xl border border-slate-200 bg-white p-5 hover:shadow-lg hover:border-slate-300 transition-all flex flex-col justify-between"
          >
            <div>
              {/* Cover image & Category badge */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-100 mb-4">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-2.5 left-2.5 rounded bg-white/95 backdrop-blur-sm px-2 py-0.5 text-[9px] font-extrabold text-slate-800 uppercase tracking-wide">
                  {service.category}
                </span>
              </div>

              {/* Service details */}
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-[10px] text-slate-400 font-mono">ID: {service.id}</span>
                <span className="flex items-center font-bold text-amber-500">
                  ★ {service.rating.toFixed(1)} <span className="text-[10px] text-slate-400 font-normal ml-0.5">({service.reviewsCount})</span>
                </span>
              </div>

              <h3 className="text-sm font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors">
                {service.title}
              </h3>

              <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                {service.description}
              </p>

              {/* Handyman provider card info */}
              <div className="mt-4 flex items-center space-x-2 border-t border-slate-100 pt-3">
                <img
                  src={service.providerAvatar}
                  alt={service.providerName}
                  className="h-6 w-6 rounded-full object-cover"
                />
                <span className="text-[11px] font-semibold text-slate-600">Provider: {service.providerName}</span>
                <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
              </div>
            </div>

            {/* Price & action footer */}
            <div className="mt-5 flex items-center justify-between border-t border-slate-50 pt-3">
              <div>
                <span className="text-lg font-extrabold text-slate-900">${service.price}</span>
                <span className="text-[11px] text-slate-400"> / {service.unit}</span>
              </div>

              <button
                onClick={() => setBookingService(service)}
                className="text-xs font-bold rounded-lg bg-slate-900 hover:bg-blue-600 text-white px-3.5 py-1.5 transition-all active:scale-95 cursor-pointer"
                id={`book-service-btn-${service.id}`}
              >
                Book Service
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* On-Demand Service Scheduling Modal */}
      {bookingService && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4" id="service-booking-modal">
          <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-150">
            <button
              onClick={() => setBookingService(null)}
              className="absolute top-4 right-4 p-1 rounded-full text-slate-400 hover:bg-slate-100"
            >
              <X className="h-4 w-4" />
            </button>

            <h3 className="text-base font-extrabold text-slate-900 pr-6">
              Schedule: {bookingService.title}
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Confirm your specific timing, and we will dispatch our certified pro {bookingService.providerName} to your address.
            </p>

            <form onSubmit={handleConfirmServiceBooking} className="mt-5 space-y-4">
              
              {/* Service Date Selector */}
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Service Date</label>
                <div className="relative">
                  <input
                    type="date"
                    required
                    value={serviceDate}
                    onChange={(e) => setServiceDate(e.target.value)}
                    className="w-full text-xs rounded-lg border border-slate-200 p-2.5 text-slate-700 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              {/* Time Slot dropdown */}
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Preferred Time Slot</label>
                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full text-xs rounded-lg border border-slate-200 p-2.5 text-slate-700 focus:outline-none focus:border-blue-500 cursor-pointer"
                >
                  <option value="08:00 AM - 11:00 AM">Morning Early (08:00 AM - 11:00 AM)</option>
                  <option value="11:00 AM - 02:00 PM">Mid-Day (11:00 AM - 02:00 PM)</option>
                  <option value="02:00 PM - 05:00 PM">Afternoon (02:00 PM - 05:00 PM)</option>
                  <option value="05:00 PM - 08:00 PM">Evening Late (05:00 PM - 08:00 PM)</option>
                </select>
              </div>

              {/* Payment Gateway */}
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Payment Method</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPayMethod('WALLET')}
                    className={`text-xs py-2 px-1 rounded-lg border font-bold transition-all ${
                      payMethod === 'WALLET' ? 'border-blue-600 bg-blue-50/50 text-blue-700' : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    Wallet Balance
                  </button>
                  <button
                    type="button"
                    onClick={() => setPayMethod('STRIPE')}
                    className={`text-xs py-2 px-1 rounded-lg border font-bold transition-all ${
                      payMethod === 'STRIPE' ? 'border-blue-600 bg-blue-50/50 text-blue-700' : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    Stripe / Card
                  </button>
                </div>
              </div>

              {/* Pricing totals block */}
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 space-y-1.5 text-xs text-slate-600 font-semibold">
                <div className="flex justify-between">
                  <span>Base Rate Booking Fee</span>
                  <span>${bookingService.price}</span>
                </div>
                <div className="flex justify-between">
                  <span>Travel & Safety Charge</span>
                  <span className="text-emerald-600">FREE</span>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-2 text-slate-900 font-extrabold">
                  <span>Total Due</span>
                  <span>${bookingService.price}</span>
                </div>
              </div>

              {/* Confirm Submit */}
              <button
                type="submit"
                className="w-full flex items-center justify-center rounded-lg bg-blue-600 hover:bg-blue-700 px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-blue-500/10 cursor-pointer"
                id="service-final-confirm-btn"
              >
                Confirm Booking
              </button>

            </form>
          </div>
        </div>
      )}

    </section>
  );
}
