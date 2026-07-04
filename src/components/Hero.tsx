import React, { useState } from 'react';
import { Search, MapPin, Calendar, Users, Building, DollarSign, ArrowRight, ShieldCheck, Star, UsersRound, Award } from 'lucide-react';

interface HeroProps {
  onSearch: (filters: {
    location: string;
    propertyType: string;
    budget: number;
    genderPreference: string;
  }) => void;
  onNavigate: (page: string) => void;
}

export default function Hero({ onSearch, onNavigate }: HeroProps) {
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState('All');
  const [budget, setBudget] = useState(1500);
  const [guests, setGuests] = useState('1');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({
      location,
      propertyType: propertyType === 'All' ? '' : propertyType,
      budget,
      genderPreference: ''
    });
    onNavigate('properties');
  };

  return (
    <section className="relative overflow-hidden bg-slate-900 text-white py-16 sm:py-24" id="hero-section">
      {/* Dynamic Background Mesh Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-25"></div>
      
      {/* Decorative colored ambient lighting */}
      <div className="absolute top-1/4 left-1/3 -z-10 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl"></div>
      <div className="absolute bottom-1/3 right-1/4 -z-10 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl"></div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          
          {/* Tagline Pill */}
          <div className="inline-flex items-center space-x-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-blue-400">
            <Award className="h-4 w-4" />
            <span>More than a stay. It&apos;s your Second Home.</span>
          </div>

          {/* Premium Headline */}
          <h1 className="font-sans text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl" id="hero-headline">
            Find Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Second Home</span> With Trusted Services
          </h1>

          {/* Subtitle */}
          <p className="text-lg text-slate-300 max-w-2xl mx-auto font-sans font-light leading-relaxed">
            Book verified rental homes, premium PGs, student co-living spaces, hostels, and professional certified home services, altogether in one beautiful app.
          </p>
        </div>

        {/* Luxury Search Console Component */}
        <div className="mt-12 max-w-5xl mx-auto">
          <form 
            onSubmit={handleSearchSubmit}
            className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl shadow-2xl space-y-4 md:space-y-0 md:flex md:items-center md:gap-3"
            id="hero-search-form"
          >
            {/* Field 1: Destination */}
            <div className="flex-1 min-w-[180px]">
              <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <MapPin className="h-3 w-3 text-blue-400" /> Location
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Where to live? (e.g. Bangalore)"
                className="w-full rounded-lg bg-white/10 px-3 py-2.5 text-sm text-white placeholder-slate-400 border border-white/5 focus:border-blue-500 focus:bg-white/20 focus:outline-none transition-all"
              />
            </div>

            {/* Field 2: Accommodation Type */}
            <div className="w-full md:w-48">
              <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Building className="h-3 w-3 text-blue-400" /> Property Type
              </label>
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="w-full rounded-lg bg-white/10 px-3 py-2.5 text-sm text-white border border-white/5 focus:border-blue-500 focus:bg-white/20 focus:outline-none transition-all cursor-pointer"
              >
                <option value="All" className="bg-slate-900 text-white">All Options</option>
                <option value="Apartment" className="bg-slate-900 text-white">Apartment</option>
                <option value="PG" className="bg-slate-900 text-white">PG Co-living</option>
                <option value="Hostel" className="bg-slate-900 text-white">Hostel</option>
                <option value="Villa" className="bg-slate-900 text-white">Luxury Villa</option>
              </select>
            </div>

            {/* Field 3: Budget Range Slider */}
            <div className="w-full md:w-56">
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                  <DollarSign className="h-3 w-3 text-blue-400" /> Max Monthly Rent
                </label>
                <span className="text-xs font-mono font-bold text-emerald-400">${budget}</span>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min="200"
                  max="4000"
                  step="50"
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="w-full h-1.5 rounded-lg bg-white/20 appearance-none cursor-pointer accent-blue-500"
                />
              </div>
            </div>

            {/* Field 4: Guests count */}
            <div className="w-full md:w-32">
              <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Users className="h-3 w-3 text-blue-400" /> Occupants
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full rounded-lg bg-white/10 px-3 py-2.5 text-sm text-white border border-white/5 focus:border-blue-500 focus:bg-white/20 focus:outline-none transition-all cursor-pointer"
              >
                <option value="1" className="bg-slate-900">1 Person</option>
                <option value="2" className="bg-slate-900">2 People</option>
                <option value="3" className="bg-slate-900">3 People</option>
                <option value="4+" className="bg-slate-900">4+ Shared</option>
              </select>
            </div>

            {/* Search Trigger Button */}
            <div className="pt-2 md:pt-4 md:self-end">
              <button
                type="submit"
                className="w-full flex items-center justify-center space-x-2 rounded-lg bg-blue-600 hover:bg-blue-500 active:scale-95 px-6 py-2.5 font-semibold text-white shadow-lg shadow-blue-600/30 transition-all cursor-pointer duration-150"
              >
                <Search className="h-4 w-4" />
                <span>Search</span>
              </button>
            </div>
          </form>
        </div>

        {/* Dynamic statistics section */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-white/10 pt-10" id="hero-stats">
          {[
            { value: '1,400+', label: 'Verified Properties', desc: 'Apartments, PGs, & Hostels' },
            { value: '25,000+', label: 'Trusted Bookings', desc: 'Secure monthly checkins' },
            { value: '100%', label: 'KYC Verified Owners', desc: 'Secure landlord checks' },
            { value: '4.8★', label: 'Average Service Rating', desc: 'Certified home services' }
          ].map((stat, i) => (
            <div key={i} className="text-center md:text-left space-y-1">
              <div className="text-2xl font-extrabold text-white font-sans">{stat.value}</div>
              <div className="text-xs font-semibold text-slate-300">{stat.label}</div>
              <div className="text-[11px] text-slate-400 font-light">{stat.desc}</div>
            </div>
          ))}
        </div>

        {/* High-fidelity assurances */}
        <div className="mt-10 flex flex-wrap justify-center items-center gap-6 text-xs text-slate-400 border-t border-white/5 pt-6">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
            Zero-brokerage landlord connections
          </span>
          <span className="flex items-center gap-1.5">
            <Star className="h-4 w-4 text-amber-500" />
            24/7 on-site tenant assistance guarantee
          </span>
          <span className="flex items-center gap-1.5">
            <UsersRound className="h-4 w-4 text-blue-500" />
            Certified on-demand handymen & maids
          </span>
        </div>

      </div>
    </section>
  );
}
