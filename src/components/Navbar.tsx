import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { Home, Compass, User as UserIcon, Wallet, LogOut, Bell, Shield, Layers, HelpCircle, FileText, Settings, Heart } from 'lucide-react';

interface NavbarProps {
  currentUser: User | null;
  onRoleChange: (role: UserRole) => void;
  onNavigate: (page: string) => void;
  activePage: string;
  onOpenAuth: () => void;
  onLogout: () => void;
  onOpenAiAssistant: () => void;
  savedCount: number;
}

export default function Navbar({
  currentUser,
  onRoleChange,
  onNavigate,
  activePage,
  onOpenAuth,
  onLogout,
  onOpenAiAssistant,
  savedCount
}: NavbarProps) {
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showNotificationMenu, setShowNotificationMenu] = useState(false);

  const rolesList: { role: UserRole; label: string; desc: string }[] = [
    { role: 'CUSTOMER', label: 'Customer (Tenant)', desc: 'Book homes and services' },
    { role: 'OWNER', label: 'Property Owner', desc: 'List rentals and manage revenue' },
    { role: 'PROVIDER', label: 'Service Provider', desc: 'Manage jobs & service orders' },
    { role: 'ADMIN', label: 'Administrator', desc: 'Platform supervision & logs' }
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand Logo */}
        <div 
          onClick={() => onNavigate('home')} 
          className="flex cursor-pointer items-center space-x-2.5 group"
          id="nav-logo"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-500/20 transition-all duration-300 group-hover:scale-105 group-hover:bg-blue-700">
            <Home className="h-5.5 w-5.5" />
          </div>
          <div>
            <span className="font-sans text-xl font-extrabold tracking-tight text-slate-900">
              Second<span className="text-blue-600">Home</span>
            </span>
            <p className="text-[9px] font-mono tracking-widest text-slate-400 uppercase">
              Premier Living
            </p>
          </div>
        </div>

        {/* Desktop Main Navigation */}
        <nav className="hidden md:flex items-center space-x-1.5" id="nav-desktop-links">
          {[
            { id: 'home', label: 'Home' },
            { id: 'properties', label: 'Rentals & PGs' },
            { id: 'services', label: 'Home Services' },
            { id: 'developer', label: 'Dev Center' }
          ].map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-250 ${
                  isActive
                    ? 'text-blue-600 bg-blue-50/70 font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* User Settings & Interactive Roles Portal */}
        <div className="flex items-center space-x-3" id="nav-user-actions">
          
          {/* Quick AI Assistant Trigger */}
          <button
            onClick={onOpenAiAssistant}
            className="relative flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold rounded-full bg-slate-900 hover:bg-blue-600 text-white transition-all duration-300 shadow-md hover:shadow-blue-500/10 hover:-translate-y-0.5 animate-pulse"
            id="nav-ai-assistant-btn"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span>AI Co-pilot</span>
          </button>

          {currentUser ? (
            <>
              {/* Wallet Quick Balance Display */}
              <div 
                onClick={() => onNavigate('dashboard')}
                className="hidden sm:flex cursor-pointer items-center space-x-2 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-all border border-emerald-100"
                id="nav-wallet-pill"
              >
                <Wallet className="h-4 w-4" />
                <span className="font-mono text-xs font-bold">${currentUser.walletBalance.toFixed(2)}</span>
              </div>

              {/* Saved wishlist counter */}
              <button
                onClick={() => onNavigate('dashboard')}
                className="relative p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
                title="Wishlist"
              >
                <Heart className="h-5 w-5" />
                {savedCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white">
                    {savedCount}
                  </span>
                )}
              </button>

              {/* Notification Center Trigger */}
              <div className="relative">
                <button
                  onClick={() => setShowNotificationMenu(!showNotificationMenu)}
                  className="relative p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
                  id="nav-notification-btn"
                >
                  <Bell className="h-5 w-5" />
                  <span className="absolute top-1 right-1 h-2.5 w-2.5 rounded-full bg-blue-600 border-2 border-white animate-bounce"></span>
                </button>

                {showNotificationMenu && (
                  <div className="absolute right-0 mt-3.5 w-80 rounded-xl border border-slate-200 bg-white p-4 shadow-xl ring-1 ring-slate-900/5 animate-in fade-in slide-in-from-top-2">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-2">
                      <span className="font-sans text-xs font-bold text-slate-900">Notifications</span>
                      <span className="text-[10px] text-blue-600 font-semibold cursor-pointer hover:underline">Mark all read</span>
                    </div>
                    <div className="space-y-3">
                      <div className="flex space-x-3">
                        <div className="h-2 w-2 mt-2 rounded-full bg-blue-600 shrink-0"></div>
                        <div>
                          <p className="text-xs font-semibold text-slate-900">Booking Confirmed</p>
                          <p className="text-[11px] text-slate-500">Your rental booking for Sterling Heights has been accepted.</p>
                          <span className="text-[9px] text-slate-400">10 mins ago</span>
                        </div>
                      </div>
                      <div className="flex space-x-3 border-t border-slate-50 pt-2">
                        <div className="h-2 w-2 mt-2 rounded-full bg-blue-600 shrink-0"></div>
                        <div>
                          <p className="text-xs font-semibold text-slate-900">Wallet Credited</p>
                          <p className="text-[11px] text-slate-500">You successfully refunded $49.00 cancellation fee.</p>
                          <span className="text-[9px] text-slate-400">2 hours ago</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Interactive Role Switcher Panel */}
              <div className="relative">
                <button
                  onClick={() => setShowRoleMenu(!showRoleMenu)}
                  className="flex items-center space-x-2 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-all text-xs font-semibold text-slate-700"
                  id="nav-role-switcher-btn"
                >
                  <Shield className="h-3.5 w-3.5 text-blue-600" />
                  <span className="max-w-[85px] truncate">{currentUser.role}</span>
                  <Layers className="h-3 w-3 text-slate-400" />
                </button>

                {showRoleMenu && (
                  <div className="absolute right-0 mt-3 w-64 rounded-xl border border-slate-200 bg-white p-2.5 shadow-xl ring-1 ring-slate-900/5 animate-in fade-in slide-in-from-top-3">
                    <p className="px-3 pt-1.5 pb-2 text-[10px] font-mono tracking-wider text-slate-400 uppercase">
                      Switch Active Role
                    </p>
                    <div className="space-y-0.5">
                      {rolesList.map((item) => (
                        <button
                          key={item.role}
                          onClick={() => {
                            onRoleChange(item.role);
                            setShowRoleMenu(false);
                            onNavigate('dashboard');
                          }}
                          className={`w-full flex flex-col items-start px-3 py-2 rounded-lg text-left transition-all ${
                            currentUser.role === item.role
                              ? 'bg-blue-50 text-blue-700'
                              : 'hover:bg-slate-50 text-slate-700'
                          }`}
                        >
                          <span className="text-xs font-bold">{item.label}</span>
                          <span className="text-[10px] text-slate-400 font-normal">{item.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* User Avatar & Dashboard Navigation */}
              <div className="flex items-center space-x-2">
                <img
                  onClick={() => onNavigate('dashboard')}
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="h-9 w-9 cursor-pointer rounded-full object-cover ring-2 ring-blue-100 hover:ring-blue-300 transition-all shadow"
                  id="nav-avatar-img"
                />
                <button
                  onClick={onLogout}
                  className="p-1.5 text-slate-400 hover:text-red-500 rounded-lg hover:bg-slate-50 transition-all"
                  title="Sign Out"
                >
                  <LogOut className="h-4.5 w-4.5" />
                </button>
              </div>
            </>
          ) : (
            <button
              onClick={onOpenAuth}
              className="px-5 py-2 text-sm font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white shadow transition-all duration-200"
              id="nav-login-btn"
            >
              Sign In
            </button>
          )}

        </div>
      </div>
    </header>
  );
}
