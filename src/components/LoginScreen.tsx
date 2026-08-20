import React, { useState } from 'react';
import { UserRole } from '../types';
import {
  Sprout,
  Store,
  ShieldCheck,
  ArrowRight,
  Clock,
  TrendingUp,
  MapPin,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

interface LoginScreenProps {
  onLogin: (role: UserRole, name: string, phone: string, location: string) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [selectedRole, setSelectedRole] = useState<UserRole>('farmer');
  const [phoneNumber, setPhoneNumber] = useState('9823456789');
  const [name, setName] = useState('Ramesh Kumar');
  const [location, setLocation] = useState('Nashik, Maharashtra');
  const [isCustomMode, setIsCustomMode] = useState(false);

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    if (role === 'farmer') {
      setName('Ramesh Kumar');
      setPhoneNumber('9823456789');
      setLocation('Nashik, Maharashtra');
    } else {
      setName('Vikram Agrawal');
      setPhoneNumber('9422288910');
      setLocation('Nashik APMC Mandi Hub');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(selectedRole, name, `+91 ${phoneNumber}`, location);
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] flex flex-col justify-between text-[#2D3436] font-sans selection:bg-[#D4E09B]">
      {/* Top Banner / Brand Intro */}
      <div className="w-full bg-[#1B4332] text-white pt-10 pb-14 px-6 rounded-b-[2.5rem] shadow-md relative overflow-hidden">
        {/* Ambient subtle glow */}
        <div className="absolute -top-16 -right-16 w-64 h-64 bg-[#D4E09B]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-md mx-auto relative z-10">
          {/* Logo badge */}
          <div className="flex items-center justify-between mb-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 backdrop-blur-md">
              <div className="w-6 h-6 rounded-md bg-[#D4E09B] text-[#1B4332] font-black text-xs flex items-center justify-center">
                F
              </div>
              <span className="text-xs font-bold tracking-wider uppercase text-[#D4E09B]">
                FasalFlow AgriTech
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-white/80 bg-black/15 px-2.5 py-1 rounded-full border border-white/10">
              <Sparkles className="w-3.5 h-3.5 text-[#D4E09B]" />
              <span>Shelf-Life Engine</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-1.5 leading-tight">
            FasalFlow
          </h1>
          <p className="text-[#D4E09B] font-bold text-base sm:text-lg uppercase tracking-wider mb-2">
            Move Before You Lose.
          </p>
          <p className="text-white/80 text-xs sm:text-sm leading-relaxed max-w-sm">
            Prevent post-harvest crop rot with real-time temperature decay modeling, emergency cold chain booking, and instant Mandi buyer liquidation.
          </p>

          {/* Quick Metrics Pills */}
          <div className="grid grid-cols-3 gap-2 mt-6 pt-4 border-t border-white/15 text-center">
            <div className="bg-black/20 backdrop-blur-sm p-2.5 rounded-xl border border-white/10">
              <p className="text-base font-extrabold text-[#D4E09B]">0%</p>
              <p className="text-[10px] text-white/70 font-medium">Distress Waste</p>
            </div>
            <div className="bg-black/20 backdrop-blur-sm p-2.5 rounded-xl border border-white/10">
              <p className="text-base font-extrabold text-[#D4E09B]">18 hrs</p>
              <p className="text-[10px] text-white/70 font-medium">Early Warning</p>
            </div>
            <div className="bg-black/20 backdrop-blur-sm p-2.5 rounded-xl border border-white/10">
              <p className="text-base font-extrabold text-white">₹38k+</p>
              <p className="text-[10px] text-white/70 font-medium">Avg Saved / Lot</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Login & Role Card */}
      <div className="flex-1 max-w-md w-full mx-auto px-4 -mt-8 z-20 pb-8">
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#E8E4D9]">
          {/* Step Header */}
          <div className="mb-5">
            <h2 className="text-lg font-bold text-[#1B4332]">Select Your Role</h2>
            <p className="text-xs text-[#636E72]">Choose how you wish to experience the FasalFlow MVP</p>
          </div>

          {/* Role Selection Tabs / Cards */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {/* Farmer Card */}
            <button
              type="button"
              id="role-select-farmer"
              onClick={() => handleRoleSelect('farmer')}
              className={`flex flex-col items-center text-center p-4 rounded-2xl border-2 transition-all cursor-pointer relative ${
                selectedRole === 'farmer'
                  ? 'border-[#1B4332] bg-[#F9F7F2] text-[#1B4332] shadow-xs'
                  : 'border-[#E8E4D9] bg-white text-[#636E72] hover:border-[#1B4332]/40'
              }`}
            >
              {selectedRole === 'farmer' && (
                <div className="absolute top-2.5 right-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#1B4332] fill-[#D4E09B]" />
                </div>
              )}
              <div className="w-12 h-12 rounded-2xl bg-[#D4E09B]/40 flex items-center justify-center text-2xl mb-2">
                🌾
              </div>
              <span className="font-bold text-sm text-[#2D3436]">I am a Farmer</span>
              <span className="text-[11px] text-[#636E72] mt-0.5 leading-tight">
                Kisan / Grower
              </span>
              <span className="mt-2 text-[10px] font-semibold px-2 py-0.5 bg-[#1B4332] text-white rounded-md">
                Track & Liquidate
              </span>
            </button>

            {/* Buyer Card */}
            <button
              type="button"
              id="role-select-buyer"
              onClick={() => handleRoleSelect('buyer')}
              className={`flex flex-col items-center text-center p-4 rounded-2xl border-2 transition-all cursor-pointer relative ${
                selectedRole === 'buyer'
                  ? 'border-[#1B4332] bg-[#F9F7F2] text-[#1B4332] shadow-xs'
                  : 'border-[#E8E4D9] bg-white text-[#636E72] hover:border-[#1B4332]/40'
              }`}
            >
              {selectedRole === 'buyer' && (
                <div className="absolute top-2.5 right-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#1B4332] fill-[#D4E09B]" />
                </div>
              )}
              <div className="w-12 h-12 rounded-2xl bg-[#A3B18A]/30 flex items-center justify-center text-2xl mb-2">
                🛒
              </div>
              <span className="font-bold text-sm text-[#2D3436]">I am a Buyer</span>
              <span className="text-[11px] text-[#636E72] mt-0.5 leading-tight">
                Trader / Processor
              </span>
              <span className="mt-2 text-[10px] font-semibold px-2 py-0.5 bg-[#A3B18A] text-[#1B4332] rounded-md">
                Direct Sourcing
              </span>
            </button>
          </div>

          {/* Quick Profile Summary Box */}
          <div className="bg-[#F9F7F2] rounded-2xl p-3.5 border border-[#E8E4D9] mb-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-[#636E72]">Active Demo Profile:</span>
              <button
                type="button"
                onClick={() => setIsCustomMode(!isCustomMode)}
                className="text-[11px] text-[#1B4332] font-bold underline cursor-pointer"
              >
                {isCustomMode ? 'Use Preset Demo' : 'Edit Details'}
              </button>
            </div>

            {isCustomMode ? (
              <div className="space-y-2.5">
                <div>
                  <label className="text-[11px] text-[#636E72] font-medium block">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full text-xs font-semibold px-2.5 py-1.5 bg-white border border-[#E8E4D9] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#1B4332]"
                    placeholder="Enter name"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-[#636E72] font-medium block">Mobile Number</label>
                  <div className="flex">
                    <span className="inline-flex items-center px-2 text-xs bg-[#F0EEE4] border border-r-0 border-[#E8E4D9] rounded-l-xl text-[#636E72]">
                      +91
                    </span>
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className="w-full text-xs font-semibold px-2.5 py-1.5 bg-white border border-[#E8E4D9] rounded-r-xl focus:outline-none focus:ring-1 focus:ring-[#1B4332]"
                      placeholder="10 digit number"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[11px] text-[#636E72] font-medium block">Location / Mandi</label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full text-xs font-semibold px-2.5 py-1.5 bg-white border border-[#E8E4D9] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#1B4332]"
                    placeholder="e.g. Nashik, Maharashtra"
                  />
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#A3B18A] flex items-center justify-center text-xs font-bold text-[#1B4332]">
                  {name.split(' ').map((n) => n[0]).join('') || 'FF'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-[#2D3436] truncate">{name}</p>
                  <p className="text-[11px] text-[#636E72] flex items-center gap-1 mt-0.5 truncate">
                    <MapPin className="w-3 h-3 text-[#636E72]" />
                    <span>{location}</span>
                  </p>
                  <p className="text-[10px] text-[#636E72] mt-0.5 font-mono">+91 {phoneNumber}</p>
                </div>
              </div>
            )}
          </div>

          {/* Login / Continue CTA */}
          <form onSubmit={handleSubmit} className="space-y-3">
            <button
              type="submit"
              id="btn-login-continue"
              className="w-full py-3.5 px-4 rounded-xl bg-[#1B4332] hover:bg-[#235641] active:scale-[0.99] text-white font-bold text-sm shadow-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <span>Continue to {selectedRole === 'farmer' ? 'Farmer Dashboard' : 'Buyer Sourcing Hub'}</span>
              <ArrowRight className="w-4 h-4 text-[#D4E09B]" />
            </button>

            <div className="flex items-center justify-center gap-2 pt-2 text-[11px] text-[#636E72]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#1B4332]" />
              <span>APMC & Cold Storage Network Verified</span>
            </div>
          </form>
        </div>
      </div>

      {/* Footer Branding */}
      <div className="text-center py-4 text-xs text-[#636E72]">
        <p className="font-semibold text-[#2D3436]">FasalFlow AgriTech · Move Before You Lose</p>
        <p className="text-[10px] mt-0.5 text-[#636E72]">Designed for Indian Perishable Supply Chains & Mandis</p>
      </div>
    </div>
  );
};
