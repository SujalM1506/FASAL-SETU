import React from 'react';
import {
  Home,
  PlusCircle,
  Store,
  User,
  RotateCcw,
  Languages,
} from 'lucide-react';
import { UserRole } from '../types';

export type ActiveTab = 'home' | 'harvest' | 'market' | 'profile';

interface NavigationProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  userRole: UserRole;
  toggleRole: () => void;
  onQuickAddHarvest: () => void;
  criticalCount: number;
  userName: string;
  language: 'en' | 'hi' | 'mr';
  setLanguage: (lang: 'en' | 'hi' | 'mr') => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeTab,
  setActiveTab,
  userRole,
  toggleRole,
  onQuickAddHarvest,
  criticalCount,
  userName,
  language,
  setLanguage,
}) => {
  return (
    <>
      {/* Desktop Top Header */}
      <header className="hidden md:flex items-center justify-between px-8 py-4 bg-[#1B4332] text-white shadow-sm border-b border-[#2d5d47] sticky top-0 z-40">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('home')}>
          <div className="w-9 h-9 rounded-xl bg-[#D4E09B] flex items-center justify-center text-[#1B4332] font-black text-lg shadow-sm">
            F
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold tracking-tight text-xl text-white">FasalFlow</span>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#2d5d47] text-[#D4E09B] border border-[#3d7058]">
                {userRole}
              </span>
            </div>
            <p className="text-[10px] uppercase tracking-widest text-white/60 font-medium">Move Before You Lose</p>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <nav className="flex items-center gap-1.5 bg-black/15 p-1.5 rounded-2xl border border-white/10">
          <button
            id="nav-desktop-home"
            onClick={() => setActiveTab('home')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'home'
                ? 'bg-white/15 text-white shadow-xs'
                : 'text-white/70 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Home className="w-4 h-4" />
            <span>Dashboard</span>
            {criticalCount > 0 && userRole === 'farmer' && (
              <span className="ml-1 w-2 h-2 rounded-full bg-red-400 animate-ping" />
            )}
          </button>

          <button
            id="nav-desktop-harvest"
            onClick={() => {
              setActiveTab('harvest');
              onQuickAddHarvest();
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'harvest'
                ? 'bg-white/15 text-white shadow-xs'
                : 'text-white/70 hover:bg-white/10 hover:text-white'
            }`}
          >
            <PlusCircle className="w-4 h-4" />
            <span>{userRole === 'farmer' ? 'Add & Check Harvest' : 'Produce Monitor'}</span>
          </button>

          <button
            id="nav-desktop-market"
            onClick={() => setActiveTab('market')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'market'
                ? 'bg-white/15 text-white shadow-xs'
                : 'text-white/70 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Store className="w-4 h-4" />
            <span>Marketplace</span>
          </button>

          <button
            id="nav-desktop-profile"
            onClick={() => setActiveTab('profile')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'profile'
                ? 'bg-white/15 text-white shadow-xs'
                : 'text-white/70 hover:bg-white/10 hover:text-white'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Profile</span>
          </button>
        </nav>

        {/* User Info & Role Switcher */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-black/15 px-2.5 py-1.5 rounded-xl border border-white/10 text-xs">
            <Languages className="w-3.5 h-3.5 text-[#D4E09B]" />
            <select
              aria-label="Select language"
              value={language}
              onChange={(e) => setLanguage(e.target.value as any)}
              className="bg-transparent text-white font-medium focus:outline-none cursor-pointer text-xs"
            >
              <option value="en" className="bg-[#1B4332] text-white">EN</option>
              <option value="hi" className="bg-[#1B4332] text-white">हिंदी</option>
              <option value="mr" className="bg-[#1B4332] text-white">मराठी</option>
            </select>
          </div>

          <button
            id="btn-desktop-toggle-role"
            onClick={toggleRole}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#2d5d47] hover:bg-[#386b53] text-white text-xs font-semibold border border-[#427960] transition-colors cursor-pointer"
            title="Switch between Farmer and Buyer mode"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#D4E09B]" />
            <span>Role: <strong className="text-[#D4E09B] capitalize">{userRole}</strong></span>
          </button>

          <div className="flex items-center gap-2.5 pl-2 border-l border-white/15">
            <div className="w-8 h-8 rounded-full bg-[#A3B18A] flex items-center justify-center text-xs font-bold text-[#1B4332]">
              {userName.split(' ').map((n) => n[0]).join('') || 'FF'}
            </div>
            <div className="text-left">
              <p className="text-xs font-bold text-white leading-tight">{userName}</p>
              <p className="text-[10px] text-white/60 capitalize">{userRole} Account</p>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Top Brand Bar */}
      <div className="md:hidden flex items-center justify-between px-4 py-3 bg-[#1B4332] text-white sticky top-0 z-40 shadow-xs border-b border-[#2d5d47]">
        <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => setActiveTab('home')}>
          <div className="w-8 h-8 rounded-lg bg-[#D4E09B] flex items-center justify-center text-[#1B4332] font-black text-base shadow-xs">
            F
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold tracking-tight text-lg text-white">FasalFlow</span>
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#2d5d47] text-[#D4E09B]">
                {userRole === 'farmer' ? 'FARMER' : 'BUYER'}
              </span>
            </div>
            <p className="text-[9px] uppercase tracking-widest text-white/60">Move Before You Lose</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="btn-mobile-role-badge"
            onClick={toggleRole}
            className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#2d5d47] border border-[#3e725a] text-[11px] font-semibold text-white active:scale-95 transition-transform cursor-pointer"
          >
            <span>{userRole === 'farmer' ? '👨‍🌾 Farmer' : '🏬 Buyer'}</span>
            <RotateCcw className="w-3 h-3 text-[#D4E09B] ml-0.5" />
          </button>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#FDFBF7]/95 backdrop-blur-md border-t border-[#E8E4D9] px-3 py-1.5 shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
        <div className="flex items-center justify-around max-w-md mx-auto">
          {/* 1. Home */}
          <button
            id="nav-mobile-home"
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all cursor-pointer ${
              activeTab === 'home'
                ? 'text-[#1B4332] font-bold'
                : 'text-[#636E72] hover:text-[#2D3436]'
            }`}
          >
            <div className="relative">
              <Home className={`w-5 h-5 ${activeTab === 'home' ? 'stroke-[2.5px]' : 'stroke-2'}`} />
              {criticalCount > 0 && userRole === 'farmer' && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white animate-pulse" />
              )}
            </div>
            <span className="text-[11px] mt-0.5">Home</span>
            {activeTab === 'home' && (
              <span className="w-1.5 h-1.5 rounded-full bg-[#1B4332] mt-0.5" />
            )}
          </button>

          {/* 2. Harvest */}
          <button
            id="nav-mobile-harvest"
            onClick={() => {
              setActiveTab('harvest');
            }}
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all cursor-pointer ${
              activeTab === 'harvest'
                ? 'text-[#1B4332] font-bold'
                : 'text-[#636E72] hover:text-[#2D3436]'
            }`}
          >
            <div className="relative">
              <PlusCircle className={`w-5 h-5 ${activeTab === 'harvest' ? 'stroke-[2.5px]' : 'stroke-2'}`} />
            </div>
            <span className="text-[11px] mt-0.5">Harvest</span>
            {activeTab === 'harvest' && (
              <span className="w-1.5 h-1.5 rounded-full bg-[#1B4332] mt-0.5" />
            )}
          </button>

          {/* 3. Market */}
          <button
            id="nav-mobile-market"
            onClick={() => setActiveTab('market')}
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all cursor-pointer ${
              activeTab === 'market'
                ? 'text-[#1B4332] font-bold'
                : 'text-[#636E72] hover:text-[#2D3436]'
            }`}
          >
            <Store className={`w-5 h-5 ${activeTab === 'market' ? 'stroke-[2.5px]' : 'stroke-2'}`} />
            <span className="text-[11px] mt-0.5">Market</span>
            {activeTab === 'market' && (
              <span className="w-1.5 h-1.5 rounded-full bg-[#1B4332] mt-0.5" />
            )}
          </button>

          {/* 4. Profile */}
          <button
            id="nav-mobile-profile"
            onClick={() => setActiveTab('profile')}
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all cursor-pointer ${
              activeTab === 'profile'
                ? 'text-[#1B4332] font-bold'
                : 'text-[#636E72] hover:text-[#2D3436]'
            }`}
          >
            <User className={`w-5 h-5 ${activeTab === 'profile' ? 'stroke-[2.5px]' : 'stroke-2'}`} />
            <span className="text-[11px] mt-0.5">Profile</span>
            {activeTab === 'profile' && (
              <span className="w-1.5 h-1.5 rounded-full bg-[#1B4332] mt-0.5" />
            )}
          </button>
        </div>
      </nav>
    </>
  );
};
