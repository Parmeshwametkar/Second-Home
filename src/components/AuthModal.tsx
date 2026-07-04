import React, { useState, useEffect } from 'react';
import { User } from '../types';
import { ShieldCheck, Mail, Lock, Bot, Check, ArrowRight, X, Sparkles, MessageSquareCode } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: User) => void;
  allUsers: User[];
}

export default function AuthModal({ isOpen, onClose, onLoginSuccess, allUsers }: AuthModalProps) {
  const [authMode, setAuthMode] = useState<'login' | 'signup' | 'otp'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<'CUSTOMER' | 'OWNER' | 'PROVIDER' | 'ADMIN'>('CUSTOMER');
  
  // OTP Flow States
  const [phone, setPhone] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [timer, setTimer] = useState(60);

  // General Status
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    let interval: any;
    if (otpSent && timer > 0) {
      interval = setInterval(() => {
        setTimer((t) => t - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [otpSent, timer]);

  if (!isOpen) return null;

  // Manual Email Login Form Handler
  const handleEmailLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // Find matching user in database mock
    const match = allUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (match) {
      setSuccess('Standard authentication match approved! Logging in...');
      setTimeout(() => {
        onLoginSuccess(match);
        setSuccess('');
        onClose();
      }, 1200);
    } else {
      setError('No registered account was found with this email. Try "sarah@gmail.com" or "david@gmail.com"!');
    }
  };

  // OTP trigger
  const handleTriggerSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) return;
    setOtpSent(true);
    setTimer(60);
    setSuccess('Simulated OTP Verification code "2026" dispatched via Secure SMS!');
  };

  // Verify OTP handler
  const handleVerifyOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (otpCode === '2026') {
      // Find matching tenant or landlord
      const match = allUsers.find(u => u.role === selectedRole) || allUsers[0];
      setSuccess(`OTP validation succeeded! Routing as verified ${match.role}...`);
      setTimeout(() => {
        onLoginSuccess(match);
        setSuccess('');
        onClose();
      }, 1200);
    } else {
      setError('Invalid OTP code. Enter simulated passcode "2026"!');
    }
  };

  // Google SSO handler
  const handleGoogleSsoSubmit = () => {
    // Choose Sarah Jenkins (Customer) as default Google match
    const googleMatch = allUsers[0]; // Sarah Jenkins
    setSuccess('Simulating Google Accounts Single Sign-On...');
    setTimeout(() => {
      onLoginSuccess(googleMatch);
      setSuccess('');
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4" id="auth-modal-overlay">
      <div className="relative w-full max-w-md rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Visual background accents */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 h-36 w-36 rounded-full bg-blue-100/40 blur-xl"></div>
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-950"
          id="close-auth-modal-btn"
        >
          <X className="h-4.5 w-4.5" />
        </button>

        {/* Logo and Greeting */}
        <div className="text-center mb-6">
          <span className="text-2xl font-extrabold tracking-tight text-slate-900">
            Second<span className="text-blue-600">Home</span>
          </span>
          <p className="text-xs text-slate-400 font-mono mt-0.5">SECURE JWT AUTH GATEWAY</p>
        </div>

        {/* Auth method selection */}
        <div className="flex border-b border-slate-100 mb-6 p-1 bg-slate-50 rounded-xl">
          <button
            onClick={() => {
              setAuthMode('login');
              setError('');
              setSuccess('');
            }}
            className={`flex-1 text-xs font-bold py-2 rounded-lg transition-all ${
              authMode === 'login' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Email Login
          </button>
          <button
            onClick={() => {
              setAuthMode('otp');
              setError('');
              setSuccess('');
            }}
            className={`flex-1 text-xs font-bold py-2 rounded-lg transition-all ${
              authMode === 'otp' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            OTP 2-Factor Login
          </button>
        </div>

        {/* Email & Password login Form */}
        {authMode === 'login' && (
          <form onSubmit={handleEmailLoginSubmit} className="space-y-4">
            
            {/* Quick helper tag */}
            <div className="bg-blue-50/50 rounded-xl p-3 border border-blue-100/50 text-[10.5px] text-blue-700 leading-normal space-y-1">
              <span className="font-extrabold block uppercase">Pre-configured Demo Accounts:</span>
              <p>• Tenant: <span className="font-mono font-bold">sarah@gmail.com</span> (pw: any)</p>
              <p>• Landlord: <span className="font-mono font-bold">david@gmail.com</span> (pw: any)</p>
              <p>• Service Pro: <span className="font-mono font-bold">carlos@gmail.com</span> (pw: any)</p>
              <p>• Admin: <span className="font-mono font-bold">admin@secondhome.com</span> (pw: any)</p>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Email address</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="name@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-xs rounded-lg border border-slate-200 pl-9 pr-3 py-2.5 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100"
                />
                <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Password</label>
              <div className="relative">
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full text-xs rounded-lg border border-slate-200 pl-9 pr-3 py-2.5 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100"
                />
                <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center space-x-1 bg-blue-600 hover:bg-blue-700 text-white font-extrabold py-2.5 text-xs rounded-xl shadow cursor-pointer transition-all"
              id="email-auth-submit-btn"
            >
              <span>Verify and Login</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </form>
        )}

        {/* OTP / 2-Factor authentication Form */}
        {authMode === 'otp' && (
          <div className="space-y-4">
            
            {/* SMS/OTP Instructions */}
            <div className="bg-slate-50 p-3 rounded-xl border text-[10px] text-slate-600 leading-normal">
              <span className="font-extrabold block text-slate-700 uppercase">Simulated OTP Flow:</span>
              <span>Select your targeted dashboard role, click "Send OTP", and enter simulated verification code <span className="font-mono font-bold text-blue-600">2026</span>!</span>
            </div>

            {!otpSent ? (
              <form onSubmit={handleTriggerSendOtp} className="space-y-4">
                
                {/* Select target role for OTP redirection */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Target Dashboard Role</label>
                  <select
                    value={selectedRole}
                    onChange={(e: any) => setSelectedRole(e.target.value)}
                    className="w-full text-xs rounded-lg border border-slate-200 p-2.5 text-slate-700 focus:outline-none cursor-pointer bg-white"
                  >
                    <option value="CUSTOMER">Customer / Tenant</option>
                    <option value="OWNER">Property Owner / Landlord</option>
                    <option value="PROVIDER">Home Service Provider</option>
                    <option value="ADMIN">System Super Admin</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="+1 (555) 019-2834"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full text-xs rounded-lg border border-slate-200 p-2.5 text-slate-700 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-slate-900 text-white font-bold py-2.5 text-xs shadow cursor-pointer hover:bg-slate-800"
                >
                  Send OTP SMS Code
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtpSubmit} className="space-y-4 animate-in slide-in-from-top-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Enter 4-Digit SMS Code</label>
                  <input
                    type="text"
                    required
                    maxLength={4}
                    placeholder="e.g. 2026"
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    className="w-full text-center font-mono font-extrabold text-base tracking-widest rounded-lg border border-slate-200 p-2.5 text-slate-900 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-blue-600 text-white font-bold py-2.5 text-xs shadow cursor-pointer hover:bg-blue-700"
                >
                  Verify Code
                </button>

                <div className="text-center">
                  <p className="text-[10px] text-slate-400 font-semibold">
                    Didn't receive SMS? Resend in <span className="font-mono text-slate-950 font-bold">{timer}s</span>
                  </p>
                </div>
              </form>
            )}
          </div>
        )}

        {/* OR Divider */}
        <div className="relative my-6 text-center">
          <div className="absolute inset-x-0 top-2 border-b border-slate-100"></div>
          <span className="relative z-10 px-3 bg-white text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">
            OR CONTINUE WITH
          </span>
        </div>

        {/* Google SSO simulated block */}
        <button
          onClick={handleGoogleSsoSubmit}
          className="w-full flex items-center justify-center space-x-2 border border-slate-200 hover:bg-slate-50 font-bold py-2 rounded-xl text-xs text-slate-700 transition-all cursor-pointer"
        >
          <span className="text-red-500 font-bold">G</span>
          <span>Google Accounts Single Sign-On</span>
        </button>

        {/* Feedback Alert banners */}
        {error && (
          <div className="bg-red-50 text-red-800 text-[11px] p-2.5 rounded-lg border border-red-100 font-bold mt-4 flex items-center">
            <X className="h-4 w-4 mr-1 text-red-600 shrink-0" /> {error}
          </div>
        )}
        {success && (
          <div className="bg-emerald-50 text-emerald-800 text-[11px] p-2.5 rounded-lg border border-emerald-100 font-bold mt-4 flex items-center">
            <Check className="h-4 w-4 mr-1 text-emerald-600 shrink-0" /> {success}
          </div>
        )}

      </div>
    </div>
  );
}
