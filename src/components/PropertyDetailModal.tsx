import React, { useState, useEffect } from 'react';
import { Property, Booking, Review } from '../types';
import { X, MapPin, Star, ShieldCheck, Heart, Share2, Compass, ArrowRight, Play, Check, Navigation, AlertCircle } from 'lucide-react';

interface PropertyDetailModalProps {
  property: Property;
  onClose: () => void;
  onBook: (bookingData: any) => void;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
}

export default function PropertyDetailModal({
  property,
  onClose,
  onBook,
  isSaved,
  onToggleSave
}: PropertyDetailModalProps) {
  const [activeImage, setActiveImage] = useState(property.images[0]);
  const [show360Mode, setShow360Mode] = useState(false);
  const [panoramicOffset, setPanoramicOffset] = useState(50); // percentage for 360 simulator
  const [showVideo, setShowVideo] = useState(false);

  // Booking states
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [occupants, setOccupants] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<'STRIPE' | 'RAZORPAY' | 'UPI' | 'WALLET'>('WALLET');
  const [couponCode, setCouponCode] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponError, setCouponError] = useState('');

  // Auto calculate invoice totals
  const rentCost = property.price;
  const depositCost = property.deposit;
  const serviceCharge = 45;
  const subTotal = rentCost + depositCost + serviceCharge;
  const totalCost = subTotal - discountAmount;

  // Coupon validator
  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    if (couponCode.toUpperCase() === 'WELCOME50') {
      setDiscountAmount(50);
      setCouponApplied(true);
    } else if (couponCode.toUpperCase() === 'HALFPRICE') {
      setDiscountAmount(Math.floor(property.price / 2));
      setCouponApplied(true);
    } else {
      setCouponError('Invalid coupon code. Try "WELCOME50" or "HALFPRICE"!');
    }
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkIn || !checkOut) {
      alert('Please fill in check-in and check-out dates!');
      return;
    }
    onBook({
      type: 'PROPERTY',
      targetId: property.id,
      targetName: property.title,
      targetImage: property.images[0],
      startDate: checkIn,
      endDate: checkOut,
      amount: totalCost,
      paymentMethod
    });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 lg:p-8 animate-in fade-in" id="property-detail-overlay">
      <div className="relative w-full max-w-6xl rounded-3xl bg-white shadow-2xl border border-slate-100 overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200">
        
        {/* Header toolbar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50 shrink-0">
          <div className="flex items-center space-x-2">
            <span className="rounded-md bg-blue-100 text-blue-800 text-[10px] font-bold px-2.5 py-1 uppercase tracking-wider">
              {property.type} Stay
            </span>
            <span className="text-xs font-semibold text-slate-500 flex items-center">
              <MapPin className="h-3.5 w-3.5 mr-1" /> {property.location}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => onToggleSave(property.id)}
              className={`p-2 rounded-full border transition-all ${
                isSaved ? 'bg-red-50 border-red-100 text-red-500' : 'bg-white border-slate-200 text-slate-500 hover:text-red-500'
              }`}
              title="Save to Wishlist"
            >
              <Heart className={`h-4.5 w-4.5 ${isSaved ? 'fill-current' : ''}`} />
            </button>
            <button
              onClick={() => alert(`Link copied: https://secondhome.com/property/${property.id}`)}
              className="p-2 rounded-full border border-slate-200 bg-white text-slate-500 hover:text-slate-800 transition-all"
              title="Share stay"
            >
              <Share2 className="h-4.5 w-4.5" />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-full border border-slate-200 bg-white text-slate-400 hover:text-slate-900 transition-all hover:bg-slate-50"
              id="close-detail-modal-btn"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Visual Media & Descriptions */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Immersive Gallery / Interactive 360 Sandbox */}
            <div className="relative aspect-video rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 shadow">
              {show360Mode ? (
                /* Interactive 360 Panoramic Simulation */
                <div className="relative h-full w-full select-none" id="panoramic-360-viewport">
                  <img
                    src={property.panoramicImage || property.images[1]}
                    alt="Panoramic Suite View"
                    className="h-full max-w-none object-cover transition-all duration-75"
                    style={{
                      width: '250%',
                      transform: `translateX(-${panoramicOffset}%)`
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-6 px-12 z-10 flex flex-col items-center">
                    <div className="w-full flex justify-between text-[11px] font-extrabold text-white mb-2 tracking-wide drop-shadow bg-black/30 px-3 py-1 rounded">
                      <span>PANNING: DRAG SLIDER TO SWEEP ROOM</span>
                      <span>360° IMMERSIVE INTERACTIVE</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={panoramicOffset}
                      onChange={(e) => setPanoramicOffset(Number(e.target.value))}
                      className="w-full h-1.5 rounded-lg appearance-none cursor-ew-resize bg-white/40 accent-blue-600"
                    />
                  </div>
                  <button
                    onClick={() => setShow360Mode(false)}
                    className="absolute top-4 left-4 z-10 rounded-lg bg-slate-950/80 backdrop-blur-sm px-3 py-1.5 text-xs text-white font-bold"
                  >
                    ← Exit Panoramic
                  </button>
                </div>
              ) : showVideo ? (
                /* Interactive Video tour play */
                <div className="relative h-full w-full bg-black">
                  <video
                    src={property.videoUrl}
                    controls
                    autoPlay
                    className="h-full w-full object-contain"
                  />
                  <button
                    onClick={() => setShowVideo(false)}
                    className="absolute top-4 left-4 z-10 rounded-lg bg-slate-950/80 backdrop-blur-sm px-3 py-1.5 text-xs text-white font-bold"
                  >
                    ← Back to Photos
                  </button>
                </div>
              ) : (
                /* Standard dynamic photo gallery */
                <div className="h-full w-full relative">
                  <img
                    src={activeImage}
                    alt={property.title}
                    className="h-full w-full object-cover"
                  />

                  {/* Panoramic/Video quick controls */}
                  <div className="absolute bottom-4 right-4 flex space-x-2 z-10">
                    {property.panoramicImage && (
                      <button
                        onClick={() => setShow360Mode(true)}
                        className="flex items-center space-x-1.5 rounded-lg bg-white/95 px-3 py-1.5 text-xs font-extrabold text-slate-900 shadow hover:bg-white"
                      >
                        <Compass className="h-3.5 w-3.5 text-blue-600 animate-spin" />
                        <span>Launch 360° Tour</span>
                      </button>
                    )}
                    {property.videoUrl && (
                      <button
                        onClick={() => setShowVideo(true)}
                        className="flex items-center space-x-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-extrabold text-white shadow hover:bg-blue-500"
                      >
                        <Play className="h-3 w-3 fill-current" />
                        <span>Play Video Tour</span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Thumbnail selectors */}
            {!show360Mode && !showVideo && (
              <div className="flex gap-2.5 overflow-x-auto pb-1">
                {property.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(img)}
                    className={`h-16 w-24 rounded-lg overflow-hidden border-2 shrink-0 transition-all ${
                      activeImage === img ? 'border-blue-600 ring-2 ring-blue-100' : 'border-slate-200'
                    }`}
                  >
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* General description */}
            <div className="space-y-3.5">
              <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl">{property.title}</h1>
              
              <div className="flex flex-wrap gap-4 text-xs font-semibold text-slate-500 border-b border-slate-100 pb-4">
                <span className="flex items-center text-amber-500">★ {property.rating.toFixed(1)} Rating</span>
                <span>•</span>
                <span>{property.reviewsCount} verified reviews</span>
                <span>•</span>
                <span className="flex items-center text-emerald-600">
                  <ShieldCheck className="h-4 w-4 mr-0.5" /> Certified Landlord
                </span>
              </div>

              <h3 className="text-sm font-extrabold text-slate-900">About this Second Home</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{property.description}</p>
            </div>

            {/* Amenities bento list */}
            <div className="space-y-3 pt-4 border-t border-slate-100">
              <h3 className="text-sm font-extrabold text-slate-900">What this stay offers</h3>
              <div className="grid grid-cols-2 gap-2.5">
                {property.amenities.map((am, i) => (
                  <div key={i} className="flex items-center space-x-2 text-xs text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    <Check className="h-3.5 w-3.5 text-blue-600 shrink-0" />
                    <span className="font-medium">{am}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Proximity & Landmark Connections */}
            <div className="space-y-3 pt-4 border-t border-slate-100">
              <h3 className="text-sm font-extrabold text-slate-900">Location Proximity</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">Nearby Colleges</span>
                  <ul className="text-xs text-slate-700 font-semibold mt-1 space-y-1">
                    {property.nearbyColleges.map((c, i) => <li key={i}>🏫 {c}</li>)}
                  </ul>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">Transit Links</span>
                  <ul className="text-xs text-slate-700 font-semibold mt-1 space-y-1">
                    {property.nearbyMetro.map((m, i) => <li key={i}>🚇 {m}</li>)}
                  </ul>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">IT Offices & Work</span>
                  <ul className="text-xs text-slate-700 font-semibold mt-1 space-y-1">
                    {property.nearbyOffices.map((o, i) => <li key={i}>💼 {o}</li>)}
                  </ul>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">Hospitals & Health</span>
                  <ul className="text-xs text-slate-700 font-semibold mt-1 space-y-1">
                    {property.nearbyHospitals.map((h, i) => <li key={i}>🏥 {h}</li>)}
                  </ul>
                </div>
              </div>
            </div>

            {/* Owner/Landlord contact card */}
            <div className="bg-blue-50/50 rounded-2xl p-4 border border-blue-100 flex items-center justify-between">
              <div className="flex items-center space-x-3.5">
                <img
                  src={property.ownerAvatar}
                  alt={property.ownerName}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <span className="text-[10px] font-mono text-blue-600 font-bold block uppercase tracking-wider">Property Landlord</span>
                  <p className="text-sm font-extrabold text-slate-900">{property.ownerName}</p>
                  <p className="text-xs text-slate-500">{property.ownerPhone}</p>
                </div>
              </div>
              <span className="inline-flex items-center rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                ● KYC APPROVED
              </span>
            </div>

          </div>

          {/* Right Column: Transactional Checkout Booking Engine */}
          <div className="lg:col-span-5">
            <div className="sticky top-0 border border-slate-200 bg-white rounded-3xl p-5 shadow-lg space-y-5" id="booking-engine-box">
              
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <div>
                  <span className="text-2xl font-extrabold text-slate-900">${property.price}</span>
                  <span className="text-slate-400 text-xs"> / month</span>
                </div>
                <span className="text-xs font-semibold text-slate-500">Security Deposit: ${property.deposit}</span>
              </div>

              <form onSubmit={handleBookingSubmit} className="space-y-4">
                
                {/* Inputs: Checkin and Checkout Dates */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Check-In Date</label>
                    <input
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      required
                      className="w-full text-xs rounded-lg border border-slate-200 p-2.5 text-slate-700 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Check-Out Date</label>
                    <input
                      type="date"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      required
                      className="w-full text-xs rounded-lg border border-slate-200 p-2.5 text-slate-700 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                {/* Occupant dropdown */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Shared Occupants</label>
                  <select
                    value={occupants}
                    onChange={(e) => setOccupants(Number(e.target.value))}
                    className="w-full text-xs rounded-lg border border-slate-200 p-2.5 text-slate-700 focus:outline-none focus:border-blue-500 cursor-pointer"
                  >
                    <option value={1}>1 Resident (Single Occupancy)</option>
                    <option value={2}>2 Residents (Double Sharing)</option>
                    <option value={3}>3 Residents (Triple Sharing)</option>
                  </select>
                </div>

                {/* Payment Gateway selector */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Payment Gateway</label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'WALLET', label: 'Wallet balance' },
                      { id: 'STRIPE', label: 'Stripe Pay' },
                      { id: 'RAZORPAY', label: 'Razorpay' },
                      { id: 'UPI', label: 'UPI / Card' }
                    ].map((m) => (
                      <button
                        type="button"
                        key={m.id}
                        onClick={() => setPaymentMethod(m.id as any)}
                        className={`text-xs py-2 px-1 rounded-lg border font-semibold transition-all ${
                          paymentMethod === m.id
                            ? 'border-blue-600 bg-blue-50/50 text-blue-700'
                            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Promo Coupon Form */}
                <div className="border-t border-slate-100 pt-4">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Apply Discount Coupon</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. WELCOME50, HALFPRICE"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      disabled={couponApplied}
                      className="flex-1 text-xs rounded-lg border border-slate-200 px-3 py-2 text-slate-700 uppercase"
                    />
                    <button
                      onClick={handleApplyCoupon}
                      type="button"
                      disabled={couponApplied || !couponCode}
                      className="px-4 py-2 text-xs font-bold rounded-lg bg-slate-900 text-white disabled:bg-slate-100 disabled:text-slate-400"
                    >
                      Apply
                    </button>
                  </div>
                  {couponApplied && (
                    <p className="text-[11px] text-emerald-600 font-bold mt-1.5 flex items-center">
                      <Check className="h-3 w-3 mr-0.5" /> Coupon successfully applied! Saved ${discountAmount}.
                    </p>
                  )}
                  {couponError && (
                    <p className="text-[11px] text-red-500 font-semibold mt-1.5 flex items-center">
                      <AlertCircle className="h-3 w-3 mr-0.5" /> {couponError}
                    </p>
                  )}
                </div>

                {/* Price Calculation breakdown */}
                <div className="border-t border-slate-100 pt-4 space-y-2 text-xs text-slate-600 font-medium">
                  <div className="flex justify-between">
                    <span>First Month Rent</span>
                    <span className="font-mono">${rentCost}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Refundable Security Deposit</span>
                    <span className="font-mono">${depositCost}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Local Utilities Setup Charge</span>
                    <span className="font-mono">${serviceCharge}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-600 font-bold">
                      <span>Promo Coupon Code Discount</span>
                      <span className="font-mono">-${discountAmount}</span>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-slate-100 pt-3 text-sm font-extrabold text-slate-900">
                    <span>Total Cost Due</span>
                    <span className="font-mono text-blue-600">${totalCost}</span>
                  </div>
                </div>

                {/* Final Book Trigger */}
                <button
                  type="submit"
                  className="w-full flex items-center justify-center space-x-2 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-98 px-4 py-3 text-sm font-extrabold text-white shadow-lg shadow-blue-600/20 transition-all cursor-pointer"
                  id="final-book-stay-btn"
                >
                  <span>Book and Issue Invoice</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

              </form>

              <p className="text-[10px] text-slate-400 text-center leading-normal mt-3">
                Refundable according to 15-day prior notice tenant policy. Digital billing managed securely via Second Home Escrow platform.
              </p>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
