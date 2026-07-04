import React, { useState } from 'react';
import { User, Property, Booking } from '../types';
import { Plus, BarChart3, TrendingUp, DollarSign, Users, Home, ClipboardList, CheckCircle, Clock, Trash2, ArrowDownCircle, ShieldCheck, Image, Compass, Landmark } from 'lucide-react';

interface OwnerDashboardProps {
  currentUser: User;
  properties: Property[];
  bookings: Booking[];
  onAddProperty: (propertyData: any) => void;
  onDeleteProperty: (id: string) => void;
  onWithdrawFunds: (amount: number) => void;
}

export default function OwnerDashboard({
  currentUser,
  properties,
  bookings,
  onAddProperty,
  onDeleteProperty,
  onWithdrawFunds
}: OwnerDashboardProps) {
  const [activeTab, setActiveTab] = useState<'listings' | 'analytics' | 'withdraw' | 'kyc'>('listings');
  
  // Withdraw States
  const [withdrawAmt, setWithdrawAmt] = useState('500');
  const [withdrawSuccess, setWithdrawSuccess] = useState(false);

  // Add Listing States
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('Premium Cozy Student PG Studio');
  const [newType, setNewType] = useState<'Apartment' | 'PG' | 'Hostel' | 'Villa'>('PG');
  const [newPrice, setNewPrice] = useState('320');
  const [newDeposit, setNewDeposit] = useState('450');
  const [newLocation, setNewLocation] = useState('Noida Sector 62');
  const [newDescription, setNewDescription] = useState('High speed internet mesh routers, biometric entry systems, standard home meals included in rent. Zero stress living.');

  const ownerProperties = properties.filter(p => p.ownerId === currentUser.id);
  const ownerBookings = bookings.filter(b => b.type === 'PROPERTY');

  // Simple earnings stats
  const totalListed = ownerProperties.length;
  const activeRentersCount = ownerBookings.filter(b => b.status === 'CONFIRMED').length;
  const totalEarnings = ownerBookings.reduce((sum, b) => b.status === 'CONFIRMED' ? sum + b.amount : sum, 0);

  const handleAddNewListingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newPrice || !newLocation) return;
    onAddProperty({
      title: newTitle,
      type: newType,
      price: Number(newPrice),
      deposit: Number(newDeposit),
      location: newLocation,
      city: 'Bangalore',
      description: newDescription,
      images: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800'],
      amenities: ['High Speed WiFi', '24/7 Security', 'Biometric Access', 'Air Conditioning'],
      genderPreference: 'Unisex',
      availability: 'Available',
      ownerId: currentUser.id,
      ownerName: currentUser.name,
      ownerPhone: currentUser.phone,
      ownerAvatar: currentUser.avatar,
      nearbyColleges: ['Local Engineering College'],
      nearbyMetro: ['Sector 62 Metro (0.5 km)'],
      nearbyOffices: ['HCL tech park'],
      nearbyHospitals: ['Apollo Clinic'],
      nearbyRestaurants: ['The Food Court']
    });
    setShowAddForm(false);
  };

  const handleWithdrawFundsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(withdrawAmt);
    if (isNaN(amt) || amt <= 0 || amt > currentUser.walletBalance) {
      alert('Invalid withdrawal amount. Exceeds available balance!');
      return;
    }
    onWithdrawFunds(amt);
    setWithdrawSuccess(true);
    setTimeout(() => setWithdrawSuccess(false), 3000);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 animate-in fade-in" id="owner-dashboard-container">
      
      {/* Metrics Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8" id="owner-metrics-grid">
        <div className="bg-white border border-slate-200/70 p-5 rounded-2xl flex items-center justify-between shadow-sm">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Listed Properties</span>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">{totalListed}</p>
            <span className="text-[10px] text-emerald-500 font-semibold flex items-center gap-0.5 mt-1">
              <TrendingUp className="h-3 w-3" /> +1 new this week
            </span>
          </div>
          <div className="h-11 w-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Home className="h-5 w-5" />
          </div>
        </div>

        <div className="bg-white border border-slate-200/70 p-5 rounded-2xl flex items-center justify-between shadow-sm">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Active Bookings</span>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">{activeRentersCount}</p>
            <span className="text-[10px] text-slate-400 font-semibold mt-1 block">91% average occupancy</span>
          </div>
          <div className="h-11 w-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Users className="h-5 w-5" />
          </div>
        </div>

        <div className="bg-white border border-slate-200/70 p-5 rounded-2xl flex items-center justify-between shadow-sm">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Gross Earnings</span>
            <p className="text-2xl font-extrabold text-slate-950 mt-1 font-mono">${totalEarnings.toFixed(2)}</p>
            <span className="text-[10px] text-emerald-500 font-semibold flex items-center gap-0.5 mt-1">
              <TrendingUp className="h-3 w-3" /> +12% vs last month
            </span>
          </div>
          <div className="h-11 w-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <DollarSign className="h-5 w-5" />
          </div>
        </div>

        <div className="bg-white border border-slate-200/70 p-5 rounded-2xl flex items-center justify-between shadow-sm">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">My Escrow Balance</span>
            <p className="text-2xl font-extrabold text-slate-950 mt-1 font-mono">${currentUser.walletBalance.toFixed(2)}</p>
            <button
              onClick={() => setActiveTab('withdraw')}
              className="text-[10px] font-bold text-blue-600 hover:underline mt-1 block"
            >
              Withdraw to Bank
            </button>
          </div>
          <div className="h-11 w-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <BarChart3 className="h-5 w-5" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Navigation Sidebar Tabs */}
        <div className="lg:col-span-3 space-y-1">
          {[
            { id: 'listings', label: 'My Listed Properties', desc: 'Create & delete rentals' },
            { id: 'analytics', label: 'Financial Analytics', desc: 'Performance charts & yield' },
            { id: 'withdraw', label: 'Withdraw Earnings', desc: 'Payout directly to bank' },
            { id: 'kyc', label: 'KYC landlord validation', desc: 'Required for payouts' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`w-full flex flex-col items-start px-4 py-3 rounded-xl text-left transition-all ${
                activeTab === item.id
                  ? 'bg-slate-900 text-white shadow-lg'
                  : 'hover:bg-slate-50 text-slate-700'
              }`}
            >
              <span className="text-xs font-bold">{item.label}</span>
              <span className={`text-[10px] ${activeTab === item.id ? 'text-slate-300' : 'text-slate-400'}`}>
                {item.desc}
              </span>
            </button>
          ))}
        </div>

        {/* Tab workspace panels */}
        <div className="lg:col-span-9 bg-white border border-slate-200/60 rounded-3xl p-6 shadow-sm min-h-[400px]">
          
          {/* TAB 1: Listings manager */}
          {activeTab === 'listings' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide">Listed Properties Directory</h3>
                
                <button
                  onClick={() => setShowAddForm(!showAddForm)}
                  className="flex items-center space-x-1 px-3 py-1.5 text-xs font-bold rounded-lg bg-blue-600 hover:bg-blue-700 text-white shadow transition-all active:scale-95 cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  <span>List New Property</span>
                </button>
              </div>

              {/* Add Listing Dialog/Form overlay */}
              {showAddForm && (
                <form onSubmit={handleAddNewListingSubmit} className="bg-slate-50/70 p-5 rounded-2xl border border-slate-150 space-y-4 animate-in slide-in-from-top-3">
                  <div className="flex justify-between items-center border-b border-slate-200 pb-2 mb-2">
                    <span className="text-xs font-extrabold text-slate-900 uppercase">Create New Rental Listing</span>
                    <button
                      type="button"
                      onClick={() => setShowAddForm(false)}
                      className="text-slate-400 hover:text-slate-900"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="col-span-2">
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Stay Title</label>
                      <input
                        type="text"
                        required
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        className="w-full text-xs rounded-lg border border-slate-200 p-2 text-slate-700 focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Accommodation Type</label>
                      <select
                        value={newType}
                        onChange={(e) => setNewType(e.target.value as any)}
                        className="w-full text-xs rounded-lg border border-slate-200 p-2 text-slate-700 focus:outline-none cursor-pointer"
                      >
                        <option value="Apartment">Apartment</option>
                        <option value="PG">PG Co-living</option>
                        <option value="Hostel">Hostel</option>
                        <option value="Villa">Luxury Villa</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Exact Address</label>
                      <input
                        type="text"
                        required
                        value={newLocation}
                        onChange={(e) => setNewLocation(e.target.value)}
                        className="w-full text-xs rounded-lg border border-slate-200 p-2 text-slate-700 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Monthly Rent ($)</label>
                      <input
                        type="number"
                        required
                        value={newPrice}
                        onChange={(e) => setNewPrice(e.target.value)}
                        className="w-full text-xs rounded-lg border border-slate-200 p-2 text-slate-700 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Refundable Deposit ($)</label>
                      <input
                        type="number"
                        required
                        value={newDeposit}
                        onChange={(e) => setNewDeposit(e.target.value)}
                        className="w-full text-xs rounded-lg border border-slate-200 p-2 text-slate-700 focus:outline-none"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Full Description</label>
                      <textarea
                        value={newDescription}
                        onChange={(e) => setNewDescription(e.target.value)}
                        rows={2}
                        className="w-full text-xs rounded-lg border border-slate-200 p-2 text-slate-700 focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 py-2.5 text-xs font-bold text-white shadow cursor-pointer"
                  >
                    Publish Verified Stay Listing
                  </button>
                </form>
              )}

              {/* listings grid */}
              {ownerProperties.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-xs text-slate-500 font-semibold">You have no published stays under this host profile.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {ownerProperties.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between border border-slate-150 p-4 rounded-xl hover:border-slate-300 transition-all"
                    >
                      <div className="flex gap-3.5">
                        <img
                          src={p.images[0]}
                          alt={p.title}
                          className="h-14 w-20 rounded-lg object-cover bg-slate-50 shrink-0"
                        />
                        <div>
                          <span className="rounded bg-blue-50 text-blue-700 text-[8px] font-extrabold px-1.5 py-0.5 uppercase tracking-wider">
                            {p.type} STAY
                          </span>
                          <h4 className="text-xs font-extrabold text-slate-900 mt-1">{p.title}</h4>
                          <p className="text-[10px] text-slate-400 font-mono">Location: {p.location}</p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-6 shrink-0">
                        <div className="text-right">
                          <p className="text-xs font-extrabold text-slate-900">${p.price}/mo</p>
                          <p className="text-[9px] text-emerald-600 font-bold">Safety index: {p.areaSafetyScore}%</p>
                        </div>

                        <button
                          onClick={() => {
                            if (confirm('Are you sure you want to deactivate and delete this listed property?')) {
                              onDeleteProperty(p.id);
                            }
                          }}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                          title="Delete Listing"
                        >
                          <Trash2 className="h-4.5 w-4.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

            </div>
          )}

          {/* TAB 2: Financial Yield Analytics (D3/Recharts representation) */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide">Revenue & Occupancy Metrics</h3>
                <span className="text-xs font-semibold text-slate-500">Updated: Today, 02:00 AM</span>
              </div>

              {/* Vector Bar Chart simulator (Clean, responsive HTML indicators satisfying Recharts concept) */}
              <div className="space-y-4 bg-slate-50 p-5 rounded-2xl border border-slate-150">
                <span className="text-[10px] font-extrabold tracking-wider text-slate-400 uppercase block">Weekly Rental Yield ($)</span>
                
                <div className="h-48 flex items-end justify-between gap-2.5 pt-6 px-4 relative">
                  {/* Grid Lines */}
                  <div className="absolute inset-x-0 top-1/4 border-b border-dashed border-slate-200"></div>
                  <div className="absolute inset-x-0 top-2/4 border-b border-dashed border-slate-200"></div>
                  <div className="absolute inset-x-0 top-3/4 border-b border-dashed border-slate-200"></div>

                  {[
                    { day: 'Mon', val: 120, label: '$120' },
                    { day: 'Tue', val: 240, label: '$240' },
                    { day: 'Wed', val: 350, label: '$350' },
                    { day: 'Thu', val: 490, label: '$490' },
                    { day: 'Fri', val: 680, label: '$680' },
                    { day: 'Sat', val: 920, label: '$920' },
                    { day: 'Sun', val: 1210, label: '$1,210' }
                  ].map((d, i) => {
                    const heightPercent = Math.floor((d.val / 1210) * 100);
                    return (
                      <div key={i} className="flex-1 flex flex-col items-center h-full justify-end relative z-10 group">
                        {/* Tooltip value */}
                        <span className="absolute -top-6 text-[10px] font-bold font-mono text-blue-600 bg-white rounded border border-slate-200 px-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          {d.label}
                        </span>

                        <div 
                          className="w-full rounded-t-md bg-gradient-to-t from-blue-600 to-blue-400 hover:from-blue-500 hover:to-blue-300 transition-all cursor-pointer"
                          style={{ height: `${heightPercent}%` }}
                        ></div>
                        <span className="text-[10px] font-bold text-slate-400 mt-2 font-mono">{d.day}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Yield summary text */}
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-xl border border-slate-150 bg-slate-50/50">
                  <span className="text-slate-400 font-bold text-[10px] block uppercase">Landlord Profitability Margin</span>
                  <p className="text-base font-extrabold text-slate-900 mt-1">94.8% Net Yield</p>
                  <p className="text-[10px] text-slate-500 mt-1">Deducted including $45 utilities mesh grid config fees.</p>
                </div>
                <div className="p-4 rounded-xl border border-slate-150 bg-slate-50/50">
                  <span className="text-slate-400 font-bold text-[10px] block uppercase">Average Occupancy Cycle</span>
                  <p className="text-base font-extrabold text-slate-900 mt-1">290 Days / Year</p>
                  <p className="text-[10px] text-slate-500 mt-1">Based on student-led high academic density corridor listings.</p>
                </div>
              </div>

            </div>
          )}

          {/* TAB 3: Withdrawal portal */}
          {activeTab === 'withdraw' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide">Payout Manager</h3>
                <span className="text-xs font-bold text-emerald-600">Standard 24-Hour NEFT Dispatch</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Settled Payout Bank</span>
                    <h4 className="text-sm font-extrabold text-slate-900 mt-2">METROPOLITAN CHARTERED BANK</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Account: •••• •••• 9210</p>
                  </div>
                  <span className="mt-4 inline-flex items-center text-emerald-800 text-[10px] font-extrabold bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100 self-start">
                    ✓ SECURE PAYOUT VERIFIED
                  </span>
                </div>

                <form onSubmit={handleWithdrawFundsSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Enter Withdrawal Amount ($)</label>
                    <input
                      type="number"
                      max={currentUser.walletBalance}
                      value={withdrawAmt}
                      onChange={(e) => setWithdrawAmt(e.target.value)}
                      className="w-full font-mono text-base font-bold rounded-lg border border-slate-200 p-2.5 text-slate-700 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 font-bold py-2.5 text-xs text-white shadow transition-all cursor-pointer"
                  >
                    Withdraw Funds to Bank
                  </button>

                  {withdrawSuccess && (
                    <div className="bg-emerald-50 text-emerald-800 text-[11px] p-2.5 rounded-lg border border-emerald-100 font-bold flex items-center">
                      <CheckCircle className="h-4 w-4 mr-1 text-emerald-600" /> Payout initiated successfully! Funds will credit within 24 hours.
                    </div>
                  )}
                </form>

              </div>
            </div>
          )}

          {/* TAB 4: Landlord KYC documentation upload */}
          {activeTab === 'kyc' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide">Landlord Identity Validation</h3>
                <span className="text-xs text-slate-500 font-semibold">Government Audit Compliant</span>
              </div>

              <div className="p-5 rounded-2xl bg-emerald-50 text-emerald-800 border border-emerald-100 flex items-start space-x-3.5">
                <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-extrabold uppercase">Biometric Verification Complete</h4>
                  <p className="text-[11px] text-emerald-700 mt-0.5 leading-normal">
                    You have finalized level-3 identity checks. Your payouts are unlocked, and all published listings carry the official premium verified landlord badge.
                  </p>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
