import React, { useState } from 'react';
import { User, HomeService, Booking } from '../types';
import { Plus, Check, Star, Trash2, Calendar, Clock, DollarSign, ShieldCheck, ClipboardCheck, Briefcase, TrendingUp } from 'lucide-react';

interface ProviderDashboardProps {
  currentUser: User;
  services: HomeService[];
  bookings: Booking[];
  onAddService: (serviceData: any) => void;
  onDeleteService: (id: string) => void;
  onWithdrawFunds: (amount: number) => void;
}

export default function ProviderDashboard({
  currentUser,
  services,
  bookings,
  onAddService,
  onDeleteService,
  onWithdrawFunds
}: ProviderDashboardProps) {
  const [activeTab, setActiveTab] = useState<'catalog' | 'jobs' | 'withdraw'>('catalog');
  
  // States
  const [withdrawAmt, setWithdrawAmt] = useState('150');
  const [withdrawSuccess, setWithdrawSuccess] = useState(false);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('Premium Room Deep Cleaning & Disinfecting');
  const [newCategory, setNewCategory] = useState('Cleaning');
  const [newPrice, setNewPrice] = useState('45');
  const [newUnit, setNewUnit] = useState('room');
  const [newDescription, setNewDescription] = useState('Full chemical disinfection, vacuum cleaning, waste disposal, bathroom sanitization. Fast and reliable pro service.');

  const providerServices = services.filter(s => s.providerId === currentUser.id);
  const providerJobs = bookings.filter(b => b.type === 'SERVICE');

  // Stats
  const jobsCompleted = providerJobs.filter(b => b.status === 'COMPLETED').length;
  const jobsPending = providerJobs.filter(b => b.status === 'CONFIRMED').length;
  const totalRevenue = providerJobs.reduce((sum, b) => b.status === 'COMPLETED' ? sum + b.amount : sum, 0);

  const handleAddNewServiceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newPrice) return;
    onAddService({
      title: newTitle,
      category: newCategory,
      price: Number(newPrice),
      unit: newUnit,
      description: newDescription,
      image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=800',
      rating: 4.8,
      reviewsCount: 12,
      providerId: currentUser.id,
      providerName: currentUser.name,
      providerAvatar: currentUser.avatar
    });
    setShowAddForm(false);
  };

  const handleWithdrawFundsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(withdrawAmt);
    if (isNaN(amt) || amt <= 0 || amt > currentUser.walletBalance) {
      alert('Invalid withdrawal amount. Exceeds current balance!');
      return;
    }
    onWithdrawFunds(amt);
    setWithdrawSuccess(true);
    setTimeout(() => setWithdrawSuccess(false), 3000);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8" id="provider-dashboard-container">
      
      {/* Provider stats banner */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8" id="provider-metrics-grid">
        <div className="bg-white border border-slate-200 p-5 rounded-2xl flex items-center justify-between shadow-sm">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Skills Registered</span>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">{providerServices.length}</p>
            <span className="text-[10px] text-slate-400 font-semibold mt-1 block">Live catalogs published</span>
          </div>
          <div className="h-11 w-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Briefcase className="h-5 w-5" />
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-5 rounded-2xl flex items-center justify-between shadow-sm">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Pending Tasks</span>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">{jobsPending}</p>
            <span className="text-[10px] text-blue-500 font-semibold mt-1 block">Requires manual visit</span>
          </div>
          <div className="h-11 w-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <Clock className="h-5 w-5" />
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-5 rounded-2xl flex items-center justify-between shadow-sm">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Jobs Completed</span>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">{jobsCompleted}</p>
            <span className="text-[10px] text-emerald-500 font-semibold flex items-center gap-0.5 mt-1">
              <TrendingUp className="h-3 w-3" /> +3 this month
            </span>
          </div>
          <div className="h-11 w-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <ClipboardCheck className="h-5 w-5" />
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-5 rounded-2xl flex items-center justify-between shadow-sm">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">My Earnings Balance</span>
            <p className="text-2xl font-extrabold text-slate-950 mt-1 font-mono">${currentUser.walletBalance.toFixed(2)}</p>
            <button
              onClick={() => setActiveTab('withdraw')}
              className="text-[10px] font-bold text-blue-600 hover:underline mt-1 block"
            >
              Transfer to Bank
            </button>
          </div>
          <div className="h-11 w-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <DollarSign className="h-5 w-5" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Navigation Sidebar */}
        <div className="lg:col-span-3 space-y-1">
          {[
            { id: 'catalog', label: 'My Skills & Services', desc: 'Manage catalog, add or delete' },
            { id: 'jobs', label: 'Assigned Customer Jobs', desc: 'Track pending task slots' },
            { id: 'withdraw', label: 'Withdraw Finished Jobs', desc: 'Send balance to bank account' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`w-full flex flex-col items-start px-4 py-3 rounded-xl text-left transition-all ${
                activeTab === item.id
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'hover:bg-slate-50 text-slate-700'
              }`}
            >
              <span className="text-xs font-bold">{item.label}</span>
              <span className={`text-[10px] ${activeTab === item.id ? 'text-blue-100' : 'text-slate-400'}`}>
                {item.desc}
              </span>
            </button>
          ))}
        </div>

        {/* Tab Workspace panel */}
        <div className="lg:col-span-9 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm min-h-[400px]">
          
          {/* TAB 1: Services Catalog */}
          {activeTab === 'catalog' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide">My Registered Skills</h3>
                
                <button
                  onClick={() => setShowAddForm(!showAddForm)}
                  className="flex items-center space-x-1 px-3 py-1.5 text-xs font-bold rounded-lg bg-blue-600 hover:bg-blue-700 text-white shadow transition-all active:scale-95 cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  <span>Register Service Offering</span>
                </button>
              </div>

              {/* Add service form */}
              {showAddForm && (
                <form onSubmit={handleAddNewServiceSubmit} className="bg-slate-50/75 p-5 rounded-2xl border border-slate-150 space-y-4 animate-in slide-in-from-top-3">
                  <div className="flex justify-between items-center border-b border-slate-200 pb-2 mb-2">
                    <span className="text-xs font-extrabold text-slate-900 uppercase">Publish Service Skill</span>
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
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Service Title</label>
                      <input
                        type="text"
                        required
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        className="w-full text-xs rounded-lg border border-slate-200 p-2 text-slate-700 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Service Category</label>
                      <select
                        value={newCategory}
                        onChange={(e) => setNewCategory(e.target.value)}
                        className="w-full text-xs rounded-lg border border-slate-200 p-2 text-slate-700 focus:outline-none cursor-pointer"
                      >
                        <option value="Cleaning">Cleaning & Maid</option>
                        <option value="Laundry">Laundry Express</option>
                        <option value="AC Repair">AC & Appliance Repair</option>
                        <option value="WiFi">WiFi Configuration</option>
                        <option value="Salon">Salon At Home</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Unit (per Hour, flat, etc.)</label>
                      <input
                        type="text"
                        required
                        value={newUnit}
                        onChange={(e) => setNewUnit(e.target.value)}
                        className="w-full text-xs rounded-lg border border-slate-200 p-2 text-slate-700 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Base Price ($)</label>
                      <input
                        type="number"
                        required
                        value={newPrice}
                        onChange={(e) => setNewPrice(e.target.value)}
                        className="w-full text-xs rounded-lg border border-slate-200 p-2 text-slate-700 focus:outline-none"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Skill Description</label>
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
                    Publish Verified Service Skill
                  </button>
                </form>
              )}

              {/* listings grid */}
              {providerServices.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-xs text-slate-500 font-semibold">You have no active skills listed under Carlos Mendoza.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {providerServices.map((s) => (
                    <div
                      key={s.id}
                      className="flex items-center justify-between border border-slate-150 p-4 rounded-xl hover:border-slate-300 transition-all"
                    >
                      <div className="flex gap-3.5">
                        <img
                          src={s.image}
                          alt={s.title}
                          className="h-14 w-20 rounded-lg object-cover bg-slate-50 shrink-0"
                        />
                        <div>
                          <span className="rounded bg-blue-50 text-blue-700 text-[8px] font-extrabold px-1.5 py-0.5 uppercase tracking-wider">
                            {s.category}
                          </span>
                          <h4 className="text-xs font-extrabold text-slate-900 mt-1">{s.title}</h4>
                          <p className="text-[10px] text-slate-400 font-mono">Unit basis: per {s.unit}</p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-6 shrink-0">
                        <div className="text-right">
                          <p className="text-xs font-extrabold text-slate-950">${s.price}</p>
                          <span className="text-[10px] text-amber-500 font-bold">★ {s.rating}</span>
                        </div>

                        <button
                          onClick={() => {
                            if (confirm('Deactivate and delete this registered skill?')) {
                              onDeleteService(s.id);
                            }
                          }}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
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

          {/* TAB 2: Jobs list */}
          {activeTab === 'jobs' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide">Assigned Customer Visits</h3>
                <span className="text-xs text-slate-500 font-semibold">{providerJobs.length} Jobs Active</span>
              </div>

              {providerJobs.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-xs text-slate-500 font-semibold">No customers have booked visits yet.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {providerJobs.map((job) => (
                    <div
                      key={job.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between border border-slate-150 p-4 rounded-xl gap-4 hover:border-slate-300 transition-all"
                    >
                      <div>
                        <span className="text-[9px] font-extrabold bg-slate-100 text-slate-600 px-2 py-0.5 rounded uppercase">
                          Task ID: #{job.id}
                        </span>
                        <h4 className="text-xs font-extrabold text-slate-900 mt-1">{job.targetName}</h4>
                        <div className="flex items-center space-x-4 mt-2 text-[10px] text-slate-500 font-mono">
                          <span className="flex items-center"><Calendar className="h-3 w-3 mr-0.5" /> Visit: {job.startDate}</span>
                          {job.timeSlot && <span className="flex items-center"><Clock className="h-3 w-3 mr-0.5" /> Slot: {job.timeSlot}</span>}
                        </div>
                      </div>

                      <div className="flex items-center gap-4 border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-100 shrink-0">
                        <div className="text-right">
                          <p className="text-xs font-mono font-extrabold text-slate-950">${job.amount}</p>
                          <span className="text-[10px] text-slate-400 font-bold uppercase">{job.paymentMethod}</span>
                        </div>
                        <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded uppercase tracking-wide ${
                          job.status === 'COMPLETED' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                        }`}>
                          {job.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

            </div>
          )}

          {/* TAB 3: Withdrawal */}
          {activeTab === 'withdraw' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide">Withdraw Escrow Balance</h3>
                <span className="text-xs font-bold text-emerald-600">Level-3 KYC Approved</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Payout Bank Account</span>
                    <h4 className="text-sm font-extrabold text-slate-900 mt-2">FEDERAL CREDIT UNION BANK</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Account: •••• •••• 1042</p>
                  </div>
                  <span className="mt-4 inline-flex items-center text-emerald-800 text-[10px] font-extrabold bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100 self-start">
                    ✓ SECURE PAYOUT VERIFIED
                  </span>
                </div>

                <form onSubmit={handleWithdrawFundsSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Withdraw Payout ($)</label>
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
                      <Check className="h-4 w-4 mr-1 text-emerald-600" /> Withdrawal successfully scheduled.
                    </div>
                  )}
                </form>

              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
