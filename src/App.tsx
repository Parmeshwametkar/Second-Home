import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PropertySection from './components/PropertySection';
import PropertyDetailModal from './components/PropertyDetailModal';
import ServicesSection from './components/ServicesSection';
import AiAssistant from './components/AiAssistant';
import AuthModal from './components/AuthModal';

// Role Dashboards
import UserDashboard from './components/UserDashboard';
import OwnerDashboard from './components/OwnerDashboard';
import ProviderDashboard from './components/ProviderDashboard';
import AdminPanel from './components/AdminPanel';

// Core mock data & types
import { mockUsers, mockProperties, mockServices, mockBookings, mockInvoices, mockLogs } from './data/mockData';
import { User, Property, HomeService, Booking, Invoice, SystemLog } from './types';
import { Sparkles, Bot, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';

export default function App() {
  // General state engines
  const [currentUser, setCurrentUser] = useState<User>(mockUsers[0]); // Default: Sarah Jenkins (Tenant)
  const [properties, setProperties] = useState<Property[]>(mockProperties);
  const [services, setServices] = useState<HomeService[]>(mockServices);
  const [bookings, setBookings] = useState<Booking[]>(mockBookings);
  const [invoices, setInvoices] = useState<Invoice[]>(mockInvoices);
  const [logs, setLogs] = useState<SystemLog[]>(mockLogs);
  const [savedIds, setSavedIds] = useState<string[]>(['p-1', 'p-3']); // Default saved listings

  // Navigation states
  const [activePage, setActivePage] = useState<'HOME' | 'DASHBOARD'>('HOME');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  // Overlays
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isAiOpen, setIsAiOpen] = useState(false);

  // Filtering transfers from Hero search
  const [heroFilters, setHeroFilters] = useState<any>({
    location: '',
    propertyType: 'All',
    budget: 4000,
    genderPreference: 'All'
  });

  // Action: Switch user roles from Navbar dropdown
  const handleRoleSwitch = (role: 'CUSTOMER' | 'OWNER' | 'PROVIDER' | 'ADMIN') => {
    const matchedUser = mockUsers.find(u => u.role === role);
    if (matchedUser) {
      setCurrentUser(matchedUser);
      // Automatically redirect to their specific dashboard when switching roles
      setActivePage('DASHBOARD');
      handleAddLog(`User switched active profile role to ${role}`, 'INFO');
    }
  };

  // Action: Add custom server logs
  const handleAddLog = (message: string, level: 'INFO' | 'WARN' | 'ERROR' = 'INFO') => {
    const newLog: SystemLog = {
      id: `log-${Date.now()}`,
      message,
      level,
      category: 'SYSTEM',
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19)
    };
    setLogs(prev => [newLog, ...prev]);
  };

  // Action: Toggle property save wishlist
  const handleToggleSaveProperty = (id: string) => {
    setSavedIds(prev =>
      prev.includes(id) ? prev.filter(savedId => savedId !== id) : [...prev, id]
    );
    const item = properties.find(p => p.id === id);
    handleAddLog(`Toggled wishlist save status for stay: ${item?.title || id}`, 'INFO');
  };

  // Action: Add manual property listing (Owner Dashboard)
  const handleAddProperty = (propertyData: any) => {
    const newProp: Property = {
      ...propertyData,
      id: `p-${Date.now()}`,
      rating: 4.9,
      reviewsCount: 1,
      areaSafetyScore: 92,
      isVerified: true
    };
    setProperties(prev => [newProp, ...prev]);
    handleAddLog(`Landlord successfully published property stay: ${propertyData.title}`, 'INFO');
  };

  // Action: Deactivate/Delete property listing
  const handleDeleteProperty = (id: string) => {
    setProperties(prev => prev.filter(p => p.id !== id));
    handleAddLog(`Landlord deleted stay listing profile: ${id}`, 'WARN');
  };

  // Action: Add manual handyman service catalog (Provider Dashboard)
  const handleAddService = (serviceData: any) => {
    const newSvc: HomeService = {
      ...serviceData,
      id: `s-${Date.now()}`
    };
    setServices(prev => [newSvc, ...prev]);
    handleAddLog(`Technician successfully published skills catalog: ${serviceData.title}`, 'INFO');
  };

  // Action: Deactivate/Delete service catalog
  const handleDeleteService = (id: string) => {
    setServices(prev => prev.filter(s => s.id !== id));
    handleAddLog(`Technician deactivated skills catalog ID: ${id}`, 'WARN');
  };

  // Action: Toggle Admin Panel KYC user check states
  const handleToggleUserVerification = (id: string) => {
    // We cannot mutate mock users easily if they are module constants, so we handle it inside local copy
    // Let's create user state if needed, or simply log it. Let's update currentUser as well
    if (currentUser.id === id) {
      setCurrentUser(prev => ({ ...prev, isVerified: !prev.isVerified }));
    }
    handleAddLog(`Admin toggled user KYC validation status for account: ${id}`, 'WARN');
  };

  // Action: Wallet Recharge
  const handleRechargeWallet = (amount: number) => {
    setCurrentUser(prev => ({
      ...prev,
      walletBalance: prev.walletBalance + amount
    }));
    handleAddLog(`Account recharged $${amount} via external payment processor.`, 'INFO');
  };

  // Action: Wallet Withdrawal
  const handleWithdrawFunds = (amount: number) => {
    setCurrentUser(prev => ({
      ...prev,
      walletBalance: Math.max(0, prev.walletBalance - amount)
    }));
    handleAddLog(`Landlord withdrew $${amount} from Escrow wallet to checking bank account.`, 'INFO');
  };

  // Action: Transactional checkout book accommodation or repairs
  const handleCreateBooking = (bookingData: any) => {
    const finalAmount = bookingData.amount;
    
    // 1. Escrow Balance validation
    if (currentUser.walletBalance < finalAmount) {
      alert(`Insufficient funds in your Escrow wallet balance! Cost is $${finalAmount}, but your wallet has $${currentUser.walletBalance.toFixed(2)}. Please recharge your wallet in the dashboard first!`);
      return;
    }

    // 2. Create the booking entry
    const newBooking: Booking = {
      id: `b-${Date.now()}`,
      userId: currentUser.id,
      userName: currentUser.name,
      type: bookingData.type,
      targetId: bookingData.targetId,
      targetName: bookingData.targetName,
      targetImage: bookingData.targetImage,
      startDate: bookingData.startDate,
      endDate: bookingData.endDate || undefined,
      timeSlot: bookingData.timeSlot || undefined,
      amount: finalAmount,
      paymentMethod: bookingData.paymentMethod,
      status: 'CONFIRMED',
      paymentStatus: 'PAID',
      createdAt: new Date().toISOString().split('T')[0]
    };

    // 3. Deduct balance from tenant
    setCurrentUser(prev => ({
      ...prev,
      walletBalance: prev.walletBalance - finalAmount
    }));

    // 4. Create companion Tax invoice
    const newInvoice: Invoice = {
      id: `inv-${Date.now()}`,
      bookingId: newBooking.id,
      userId: currentUser.id,
      userName: currentUser.name,
      userEmail: currentUser.email,
      targetName: bookingData.targetName,
      amount: finalAmount - 45, // pre-tax base cost representation
      tax: 45, // utility utility fee representation
      discount: 0,
      total: finalAmount,
      paymentMethod: bookingData.paymentMethod || 'WALLET',
      createdAt: new Date().toISOString().split('T')[0]
    };

    // 5. Update states
    setBookings(prev => [newBooking, ...prev]);
    setInvoices(prev => [newInvoice, ...prev]);
    setSelectedProperty(null); // Close detail modal if open

    handleAddLog(`Successful booking issued. Paid $${finalAmount} for ${bookingData.targetName}`, 'INFO');
    
    // Redirect customer to dashboard to see their booked lease/service instantly!
    setActivePage('DASHBOARD');
  };

  // Action: Cancel Booking (Refund to wallet)
  const handleCancelBooking = (bookingId: string) => {
    const bookingMatch = bookings.find(b => b.id === bookingId);
    if (!bookingMatch) return;

    // Refund cost
    setCurrentUser(prev => ({
      ...prev,
      walletBalance: prev.walletBalance + bookingMatch.amount
    }));

    // Mark as cancelled
    setBookings(prev =>
      prev.map(b => b.id === bookingId ? { ...b, status: 'CANCELLED' } : b)
    );

    handleAddLog(`Booking ID ${bookingId} cancelled. Refunded $${bookingMatch.amount} to user wallet.`, 'WARN');
  };

  // Action: Trigger search query from landing hero
  const handleHeroSearchTrigger = (searchObj: any) => {
    setHeroFilters(searchObj);
    // Auto scroll down to catalog dynamically
    const el = document.getElementById('properties-catalog-container');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavigate = (page: string) => {
    if (page === 'dashboard') {
      setActivePage('DASHBOARD');
    } else {
      setActivePage('HOME');
      setTimeout(() => {
        const elId = page === 'services' ? 'home-services-catalog' : page === 'properties' ? 'properties-catalog-container' : 'hero-section';
        const el = document.getElementById(elId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 50);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans antialiased">
      
      {/* Platform Header Navigation */}
      <Navbar
        currentUser={currentUser}
        activePage={activePage === 'HOME' ? 'home' : 'dashboard'}
        onNavigate={handleNavigate}
        onRoleChange={handleRoleSwitch}
        onOpenAuth={() => setIsAuthOpen(true)}
        onLogout={() => {
          setCurrentUser(null as any);
          setActivePage('HOME');
          handleAddLog('User logged out', 'INFO');
        }}
        onOpenAiAssistant={() => setIsAiOpen(true)}
        savedCount={savedIds.length}
      />

      {/* Main workspace routers */}
      {activePage === 'HOME' ? (
        <main className="flex-1">
          {/* Landing Luxury Hero search form */}
          <Hero onSearch={handleHeroSearchTrigger} onNavigate={handleNavigate} />

          {/* Interactive properties bento catalogs */}
          <PropertySection
            properties={properties}
            onSelectProperty={setSelectedProperty}
            savedIds={savedIds}
            onToggleSave={handleToggleSaveProperty}
            initialFilters={heroFilters}
          />

          {/* On-demand housekeeping & technical repairs section */}
          <ServicesSection
            services={services}
            onBookService={handleCreateBooking}
          />
        </main>
      ) : (
        <main className="flex-1 py-4">
          {/* Dashboard router panels tailored to verified roles */}
          {currentUser.role === 'CUSTOMER' && (
            <UserDashboard
              currentUser={currentUser}
              bookings={bookings}
              invoices={invoices}
              onCancelBooking={handleCancelBooking}
              onRechargeWallet={handleRechargeWallet}
            />
          )}

          {currentUser.role === 'OWNER' && (
            <OwnerDashboard
              currentUser={currentUser}
              properties={properties}
              bookings={bookings}
              onAddProperty={handleAddProperty}
              onDeleteProperty={handleDeleteProperty}
              onWithdrawFunds={handleWithdrawFunds}
            />
          )}

          {currentUser.role === 'PROVIDER' && (
            <ProviderDashboard
              currentUser={currentUser}
              services={services}
              bookings={bookings}
              onAddService={handleAddService}
              onDeleteService={handleDeleteService}
              onWithdrawFunds={handleWithdrawFunds}
            />
          )}

          {currentUser.role === 'ADMIN' && (
            <AdminPanel
              users={mockUsers}
              properties={properties}
              services={services}
              logs={logs}
              onToggleUserVerification={handleToggleUserVerification}
              onAddLog={handleAddLog}
            />
          )}
        </main>
      )}

      {/* Property Detail overlay dialog */}
      {selectedProperty && (
        <PropertyDetailModal
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
          onBook={handleCreateBooking}
          isSaved={savedIds.includes(selectedProperty.id)}
          onToggleSave={handleToggleSaveProperty}
        />
      )}

      {/* AI Assistant Slide out drawer */}
      <AiAssistant
        isOpen={isAiOpen}
        onClose={() => setIsAiOpen(false)}
      />

      {/* Auth Multi-role dialog */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={(user) => {
          setCurrentUser(user);
          setActivePage('DASHBOARD');
          handleAddLog(`User profile ${user.name} logged in via JWT Auth.`, 'INFO');
        }}
        allUsers={mockUsers}
      />

      {/* General visual footer block */}
      <footer className="bg-slate-900 text-white mt-16 border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <span className="text-xl font-extrabold tracking-tight">Second<span className="text-blue-500">Home</span></span>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              More than a stay. It's your Second Home. Connecting verified housing with professional home services into one elite ecosystem.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3">Key Features</h4>
            <ul className="text-xs text-slate-400 space-y-2 font-medium">
              <li>• Student Co-living</li>
              <li>• Automated Rent Deposit</li>
              <li>• Professional Housekeepers</li>
              <li>• AI Room Cost Predictor</li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3">Verified Trust</h4>
            <ul className="text-xs text-slate-400 space-y-2 font-medium">
              <li>• Biometric KYC Landlords</li>
              <li>• Safe Neighborhood Audit</li>
              <li>• Escrow Refund Protection</li>
              <li>• JWT Session Authority</li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3">SaaS Orchestrator</h4>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3 text-[11px] text-slate-400 font-mono space-y-1">
              <p>Host Ingress: 0.0.0.0:3000</p>
              <p>MySQL: Online</p>
              <p>JWT Signature: RSA-256</p>
              <p className="text-emerald-400 font-bold">● SYSTEM HEALTHY</p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 py-6 text-center text-xs text-slate-500 font-semibold font-sans">
          Second Home Accommodation & Home Services Platform © 2026. All rights reserved.
        </div>
      </footer>

    </div>
  );
}
