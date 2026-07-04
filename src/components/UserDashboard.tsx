import React, { useState } from 'react';
import { User, Booking, Invoice } from '../types';
import { Wallet, ShieldCheck, Ticket, Download, FileText, ArrowUpRight, HelpCircle, UserCheck, AlertTriangle, Calendar, Clock, Check, Plus, CreditCard, X } from 'lucide-react';

interface UserDashboardProps {
  currentUser: User;
  bookings: Booking[];
  invoices: Invoice[];
  onCancelBooking: (id: string) => void;
  onRechargeWallet: (amount: number) => void;
}

export default function UserDashboard({
  currentUser,
  bookings,
  invoices,
  onCancelBooking,
  onRechargeWallet
}: UserDashboardProps) {
  const [activeTab, setActiveTab] = useState<'bookings' | 'wallet' | 'invoices' | 'profile' | 'support'>('bookings');
  
  // Wallet state
  const [rechargeAmt, setRechargeAmt] = useState('100');
  const [rechargeSuccess, setRechargeSuccess] = useState(false);

  // Invoices viewer state
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);

  // Support Tickets State
  const [tickets, setTickets] = useState([
    { id: 't-1', subject: 'Door lock connectivity issue', status: 'OPEN', date: '2026-07-03' },
    { id: 't-2', subject: 'Plumbing visit request cancellation', status: 'RESOLVED', date: '2026-06-28' }
  ]);
  const [newTicketSubject, setNewTicketSubject] = useState('');

  const handleAddTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTicketSubject.trim()) return;
    setTickets([
      { id: `t-${Date.now()}`, subject: newTicketSubject, status: 'OPEN', date: new Date().toISOString().split('T')[0] },
      ...tickets
    ]);
    setNewTicketSubject('');
  };

  const handleWalletRechargeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(rechargeAmt);
    if (isNaN(amt) || amt <= 0) return;
    onRechargeWallet(amt);
    setRechargeSuccess(true);
    setTimeout(() => setRechargeSuccess(false), 3000);
  };

  const userBookings = bookings.filter(b => b.userId === currentUser.id);
  const userInvoices = invoices.filter(i => i.userId === currentUser.id);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8" id="user-dashboard-wrapper">
      
      {/* Profile Header */}
      <div className="flex flex-col md:flex-row items-center md:justify-between gap-6 bg-slate-900 text-white p-6 sm:p-8 rounded-3xl border border-slate-800 mb-8 relative overflow-hidden shadow-xl">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#000_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-25"></div>
        
        <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-5 relative z-10">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="h-20 w-20 rounded-full object-cover ring-4 ring-blue-500/30"
          />
          <div className="text-center sm:text-left space-y-1">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <h2 className="text-xl font-extrabold font-sans text-white">{currentUser.name}</h2>
              <span className="inline-flex items-center rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-bold text-emerald-400">
                <ShieldCheck className="h-3.5 w-3.5 mr-0.5" /> VERIFIED
              </span>
            </div>
            <p className="text-xs text-slate-300 font-medium">{currentUser.email}</p>
            <p className="text-xs text-slate-400 font-mono">Role Account: {currentUser.role}</p>
          </div>
        </div>

        {/* Quick wallet totals card */}
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md min-w-[200px] text-center sm:text-right relative z-10">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Wallet Balance</span>
          <p className="text-2xl font-extrabold text-emerald-400 mt-1 font-mono">${currentUser.walletBalance.toFixed(2)}</p>
          <button
            onClick={() => setActiveTab('wallet')}
            className="mt-2 text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center justify-center sm:justify-end gap-1 w-full"
          >
            <span>Load Funds</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Sidebar Tabs Navigation */}
        <div className="lg:col-span-3 space-y-1">
          {[
            { id: 'bookings', label: 'My Bookings', desc: 'Stays & repairs history' },
            { id: 'wallet', label: 'Wallet & Top Up', desc: 'Manage credit payments' },
            { id: 'invoices', label: 'Invoices Hub', desc: 'View digital statement PDFs' },
            { id: 'profile', label: 'My Profile Settings', desc: 'Personal details & KYC' },
            { id: 'support', label: 'Support Tickets', desc: 'Get assistance 24/7' }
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

        {/* Right Side: Tab Workspace Panel */}
        <div className="lg:col-span-9 bg-white border border-slate-200/60 rounded-3xl p-6 shadow-sm min-h-[400px]">
          
          {/* TAB 1: My Bookings list */}
          {activeTab === 'bookings' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide">Stays & Scheduled Services</h3>
                <span className="text-xs text-slate-500 font-semibold">{userBookings.length} Active Orders</span>
              </div>

              {userBookings.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-xs text-slate-500 font-semibold">You have no active stays or scheduled services booked yet.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {userBookings.map((b) => (
                    <div
                      key={b.id}
                      className="flex flex-col sm:flex-row items-start sm:items-center justify-between border border-slate-150 p-4 rounded-2xl gap-4 hover:border-slate-300 transition-all"
                    >
                      <div className="flex gap-4">
                        <img
                          src={b.targetImage}
                          alt={b.targetName}
                          className="h-16 w-20 rounded-lg object-cover bg-slate-50"
                        />
                        <div>
                          <span className="rounded bg-slate-100 text-slate-700 text-[9px] font-extrabold px-2 py-0.5 uppercase">
                            {b.type}
                          </span>
                          <h4 className="text-xs font-extrabold text-slate-900 mt-1">{b.targetName}</h4>
                          
                          <div className="flex items-center space-x-4 mt-2 text-[11px] text-slate-500 font-semibold">
                            <span className="flex items-center"><Calendar className="h-3 w-3 mr-1" /> {b.startDate} {b.endDate ? `to ${b.endDate}` : ''}</span>
                            {b.timeSlot && <span className="flex items-center"><Clock className="h-3 w-3 mr-1" /> {b.timeSlot}</span>}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-2 shrink-0 self-stretch sm:self-auto justify-between sm:justify-start border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100">
                        <div className="text-right">
                          <span className="text-xs text-slate-400 font-semibold">Cost Paid: </span>
                          <span className="text-sm font-mono font-extrabold text-slate-900">${b.amount}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide ${
                            b.status === 'CONFIRMED' ? 'bg-blue-50 text-blue-700' : 'bg-red-50 text-red-700'
                          }`}>
                            {b.status}
                          </span>
                          {b.status === 'CONFIRMED' && (
                            <button
                              onClick={() => {
                                if(confirm('Are you absolutely sure you want to cancel this booking? Refund will credit automatically to your wallet.')) {
                                  onCancelBooking(b.id);
                                }
                              }}
                              className="text-[10px] font-bold text-red-600 hover:bg-red-50 px-2 py-1 rounded border border-red-250 transition-all cursor-pointer"
                            >
                              Cancel Booking
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: Wallet recharge center */}
          {activeTab === 'wallet' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide">Wallet Manager</h3>
                <span className="text-xs font-bold text-emerald-600">Secure Escrow Protection Enabled</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Visual credit card and bank simulator */}
                <div className="bg-gradient-to-br from-blue-700 via-blue-800 to-slate-900 text-white rounded-2xl p-6 shadow-md relative overflow-hidden flex flex-col justify-between h-44">
                  <div className="absolute top-0 right-0 -mr-6 -mt-6 h-32 w-32 rounded-full bg-blue-600/20 blur-xl"></div>
                  <div className="flex justify-between items-start relative z-10">
                    <div>
                      <p className="text-[10px] font-bold text-blue-300 uppercase tracking-widest">Escrow Tenant Card</p>
                      <h4 className="text-lg font-extrabold tracking-wide mt-1">Second Home Pay</h4>
                    </div>
                    <CreditCard className="h-6 w-6 text-white/80" />
                  </div>

                  <div className="relative z-10 text-slate-100 font-mono text-sm tracking-widest mt-4">
                    •••• •••• •••• {currentUser.phone.slice(-4) || '2834'}
                  </div>

                  <div className="flex justify-between items-end relative z-10">
                    <div>
                      <p className="text-[9px] text-blue-300 uppercase font-bold">Holder</p>
                      <p className="text-xs font-bold uppercase">{currentUser.name}</p>
                    </div>
                    <div>
                      <p className="text-[9px] text-blue-300 uppercase font-bold">Expires</p>
                      <p className="text-xs font-bold font-mono">08/30</p>
                    </div>
                  </div>
                </div>

                {/* Form to top up wallet */}
                <form onSubmit={handleWalletRechargeSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Enter Top Up Amount ($)</label>
                    <input
                      type="number"
                      min="10"
                      max="10000"
                      value={rechargeAmt}
                      onChange={(e) => setRechargeAmt(e.target.value)}
                      className="w-full font-mono text-base font-bold rounded-lg border border-slate-200 p-2.5 text-slate-700 focus:outline-none"
                    />
                  </div>

                  {/* Preset Buttons */}
                  <div className="grid grid-cols-3 gap-2">
                    {['50', '100', '500'].map((val) => (
                      <button
                        type="button"
                        key={val}
                        onClick={() => setRechargeAmt(val)}
                        className="text-xs font-bold border border-slate-200 py-1.5 rounded-lg hover:bg-slate-50"
                      >
                        +${val}
                      </button>
                    ))}
                  </div>

                  {/* Top Up Button */}
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center space-x-1.5 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white font-bold py-2.5 text-xs shadow transition-all cursor-pointer"
                  >
                    <span>Recharge Balance via Stripe</span>
                  </button>

                  {rechargeSuccess && (
                    <div className="bg-emerald-50 text-emerald-800 text-[11px] p-2 rounded-lg border border-emerald-100 font-bold flex items-center">
                      <Check className="h-4 w-4 mr-1 text-emerald-600" /> Wallet successfully recharged!
                    </div>
                  )}
                </form>
              </div>
            </div>
          )}

          {/* TAB 3: Invoices catalog & PDF simulator */}
          {activeTab === 'invoices' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide">Invoices Hub</h3>
                <span className="text-xs text-slate-500 font-semibold">{userInvoices.length} Documents Issued</span>
              </div>

              {userInvoices.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-xs text-slate-500 font-semibold">You have no invoices generated yet.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {userInvoices.map((inv) => (
                    <div
                      key={inv.id}
                      className="flex items-center justify-between border border-slate-150 p-4 rounded-xl hover:bg-slate-50/50 cursor-pointer"
                      onClick={() => setSelectedInvoice(inv)}
                    >
                      <div className="flex items-center space-x-3">
                        <FileText className="h-5 w-5 text-blue-600" />
                        <div>
                          <p className="text-xs font-bold text-slate-900">{inv.targetName}</p>
                          <p className="text-[10px] text-slate-400 font-mono">Invoice Ref: #{inv.id} • {inv.createdAt}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <span className="text-sm font-mono font-extrabold text-slate-900">${inv.total}</span>
                        <button
                          className="text-xs font-bold bg-white text-blue-600 border px-3 py-1.5 rounded-lg hover:bg-blue-50/50 flex items-center space-x-1"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>View PDF</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Detailed Visual Invoice Modal Overlay */}
              {selectedInvoice && (
                <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
                  <div className="relative w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl border border-slate-100 animate-in zoom-in-95">
                    <button
                      onClick={() => setSelectedInvoice(null)}
                      className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:bg-slate-100"
                    >
                      <X className="h-5 w-5" />
                    </button>

                    {/* PDF Visual Layout */}
                    <div className="border border-slate-200 rounded-xl p-6 space-y-6 text-slate-700 bg-white" id="invoice-pdf-simulator">
                      <div className="flex justify-between items-start border-b border-slate-100 pb-4">
                        <div>
                          <span className="text-xl font-extrabold text-slate-900 tracking-tight">Second<span className="text-blue-600">Home</span></span>
                          <p className="text-[10px] text-slate-400 font-mono mt-0.5">Verified Living & Services Escrow</p>
                        </div>
                        <div className="text-right">
                          <h4 className="text-sm font-extrabold text-slate-900">TAX INVOICE</h4>
                          <p className="text-[10px] font-mono text-slate-400">REF ID: #{selectedInvoice.id}</p>
                          <p className="text-[10px] text-slate-500">Date: {selectedInvoice.createdAt}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-xs">
                        <div>
                          <span className="font-extrabold text-slate-400 block uppercase text-[10px]">Billed To:</span>
                          <p className="font-bold text-slate-800 mt-1">{selectedInvoice.userName}</p>
                          <p className="text-slate-500">{selectedInvoice.userEmail}</p>
                        </div>
                        <div className="text-right">
                          <span className="font-extrabold text-slate-400 block uppercase text-[10px]">Payment:</span>
                          <p className="font-bold text-slate-800 mt-1">{selectedInvoice.paymentMethod}</p>
                          <p className="text-emerald-600 font-bold">STATUS: PAID SUCCESS</p>
                        </div>
                      </div>

                      <table className="w-full text-xs text-left">
                        <thead>
                          <tr className="border-b border-slate-200 text-slate-400 uppercase text-[9px] font-bold">
                            <th className="py-2">Item / Description</th>
                            <th className="py-2 text-right">Amount</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-slate-100">
                            <td className="py-3 font-bold text-slate-800">{selectedInvoice.targetName}</td>
                            <td className="py-3 text-right font-mono font-bold">${selectedInvoice.amount}</td>
                          </tr>
                        </tbody>
                      </table>

                      <div className="flex justify-end pt-2 text-xs font-medium space-y-2">
                        <div className="w-56 space-y-2">
                          <div className="flex justify-between">
                            <span>Subtotal</span>
                            <span className="font-mono">${selectedInvoice.amount}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Local Service Tax (5%)</span>
                            <span className="font-mono">${selectedInvoice.tax}</span>
                          </div>
                          <div className="flex justify-between border-t border-slate-200 pt-2 text-sm font-extrabold text-slate-900">
                            <span>Total (Inc. Tax)</span>
                            <span className="font-mono text-blue-600">${selectedInvoice.total}</span>
                          </div>
                        </div>
                      </div>

                      <p className="text-[10px] text-slate-400 text-center border-t border-slate-100 pt-4 leading-normal">
                        Thank you for staying with us. In case of disputes, raise a platform support ticket within 48 hours.
                      </p>
                    </div>

                    <div className="mt-4 flex justify-end">
                      <button
                        onClick={() => window.print()}
                        className="px-4 py-2 text-xs font-bold rounded-lg bg-blue-600 hover:bg-blue-700 text-white flex items-center space-x-1.5"
                      >
                        <Download className="h-4 w-4" />
                        <span>Download PDF / Print</span>
                      </button>
                    </div>

                  </div>
                </div>
              )}

            </div>
          )}

          {/* TAB 4: Profile & KYC */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide">Personal Profile Settings</h3>
                <span className="text-xs font-bold text-blue-600">KYC Level 2 Authorized</span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs font-medium text-slate-700">
                <div>
                  <label className="block text-[10px] text-slate-400 uppercase mb-1">Full Name</label>
                  <input type="text" value={currentUser.name} disabled className="w-full bg-slate-50 rounded-lg p-2.5 border" />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400 uppercase mb-1">Email Address</label>
                  <input type="text" value={currentUser.email} disabled className="w-full bg-slate-50 rounded-lg p-2.5 border" />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400 uppercase mb-1">Phone Number</label>
                  <input type="text" value={currentUser.phone} disabled className="w-full bg-slate-50 rounded-lg p-2.5 border" />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400 uppercase mb-1">Verified Status</label>
                  <div className="flex items-center space-x-2 bg-emerald-50 text-emerald-800 p-2.5 rounded-lg border border-emerald-100 font-bold">
                    <UserCheck className="h-4 w-4 text-emerald-600 animate-pulse" />
                    <span>KYC PASSED APPROVED</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: Support tickets */}
          {activeTab === 'support' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide">Help & Support Tickets</h3>
                <span className="text-xs text-slate-500 font-semibold">24/7 Agent Availability</span>
              </div>

              {/* Form to submit ticket */}
              <form onSubmit={handleAddTicket} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Describe your issue or request (e.g. WiFi down)..."
                  value={newTicketSubject}
                  onChange={(e) => setNewTicketSubject(e.target.value)}
                  className="flex-1 text-xs rounded-lg border border-slate-200 px-3 py-2 text-slate-700 placeholder-slate-400 focus:outline-none focus:border-blue-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center space-x-1"
                >
                  <Plus className="h-4 w-4" />
                  <span>Raise Ticket</span>
                </button>
              </form>

              {/* Tickets list */}
              <div className="space-y-3">
                {tickets.map((t) => (
                  <div key={t.id} className="flex items-center justify-between border border-slate-150 p-4 rounded-xl">
                    <div>
                      <p className="text-xs font-bold text-slate-800">{t.subject}</p>
                      <span className="text-[10px] text-slate-400 font-mono">Ticket Ref: #{t.id} • Raised: {t.date}</span>
                    </div>
                    <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded uppercase tracking-wide ${
                      t.status === 'OPEN' ? 'bg-amber-50 text-amber-700 border border-amber-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    }`}>
                      {t.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
