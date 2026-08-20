import React, { useState } from 'react';
import { UserProfile, UserRole } from '../types';
import {
  User,
  MapPin,
  Phone,
  ShieldCheck,
  TrendingUp,
  RotateCcw,
  Languages,
  Bell,
  MessageSquare,
  LogOut,
  Award,
  Sparkles,
  Save,
  CheckCircle2,
} from 'lucide-react';

interface ProfileScreenProps {
  profile: UserProfile;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
  onSwitchRole: () => void;
  onLogout: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  profile,
  onUpdateProfile,
  onSwitchRole,
  onLogout,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(profile.name);
  const [location, setLocation] = useState(profile.location);
  const [mandiArea, setMandiArea] = useState(profile.mandiArea);
  const [whatsappAlerts, setWhatsappAlerts] = useState(profile.notifications.whatsappAlerts);
  const [smsCriticalAlerts, setSmsCriticalAlerts] = useState(profile.notifications.smsCriticalAlerts);

  const handleSave = () => {
    onUpdateProfile({
      name,
      location,
      mandiArea,
      notifications: {
        ...profile.notifications,
        whatsappAlerts,
        smsCriticalAlerts,
      },
    });
    setIsEditing(false);
  };

  return (
    <div className="max-w-2xl mx-auto px-3 sm:px-6 py-4 pb-24 md:pb-12 space-y-4 font-sans text-[#2D3436]">
      {/* 1. Profile Header Card */}
      <div className="bg-[#1B4332] text-white rounded-3xl p-6 sm:p-7 shadow-sm border border-[#2d5d47] relative overflow-hidden">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-2xl bg-[#A3B18A] flex items-center justify-center text-xl font-black text-[#1B4332] shadow-xs">
              {name.split(' ').map((n) => n[0]).join('') || 'FF'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-extrabold text-white">{name}</h1>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#2d5d47] text-[#D4E09B] border border-[#3d7058]">
                  {profile.role}
                </span>
              </div>
              <p className="text-xs text-white/70 flex items-center gap-1 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-[#D4E09B]" />
                <span>{location} · {mandiArea}</span>
              </p>
              <p className="text-[11px] text-white/60 mt-0.5 font-mono">{profile.phone}</p>
            </div>
          </div>

          <button
            type="button"
            id="btn-edit-profile-toggle"
            onClick={() => setIsEditing(!isEditing)}
            className="self-start sm:self-auto px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold text-[#D4E09B] transition-colors cursor-pointer"
          >
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </button>
        </div>
      </div>

      {/* 2. Impact & Spoilage Prevention Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white border border-[#E8E4D9] p-4 rounded-2xl shadow-xs text-center">
          <div className="w-8 h-8 rounded-full bg-[#F0EEE4] flex items-center justify-center text-[#1B4332] mx-auto mb-1.5">
            <TrendingUp className="w-4 h-4" />
          </div>
          <p className="text-lg sm:text-xl font-black text-[#1B4332]">
            ₹{(profile.lossPreventedRupees / 1000).toFixed(0)}k+
          </p>
          <p className="text-[10px] text-[#636E72] font-semibold">Loss Prevented</p>
        </div>

        <div className="bg-white border border-[#E8E4D9] p-4 rounded-2xl shadow-xs text-center">
          <div className="w-8 h-8 rounded-full bg-[#F0EEE4] flex items-center justify-center text-[#1B4332] mx-auto mb-1.5">
            <Award className="w-4 h-4" />
          </div>
          <p className="text-lg sm:text-xl font-black text-[#1B4332]">
            {(profile.cropsProtectedKg / 1000).toFixed(1)}T
          </p>
          <p className="text-[10px] text-[#636E72] font-semibold">Crops Saved</p>
        </div>

        <div className="bg-white border border-[#E8E4D9] p-4 rounded-2xl shadow-xs text-center">
          <div className="w-8 h-8 rounded-full bg-[#F0EEE4] flex items-center justify-center text-[#1B4332] mx-auto mb-1.5">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <p className="text-lg sm:text-xl font-black text-[#1B4332]">
            {profile.successfulDeals}
          </p>
          <p className="text-[10px] text-[#636E72] font-semibold">Mandi Deals</p>
        </div>
      </div>

      {/* 3. Edit Form (If editing) */}
      {isEditing && (
        <div className="bg-white rounded-2xl p-5 border border-[#E8E4D9] shadow-xs space-y-3 animate-in fade-in duration-150">
          <h3 className="font-bold text-xs uppercase tracking-wider text-[#636E72]">
            Edit Account Details
          </h3>
          <div>
            <label className="text-xs font-semibold text-[#636E72] block">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full text-xs font-bold px-3 py-2 bg-[#F9F7F2] border border-[#E8E4D9] rounded-xl mt-1 focus:outline-none focus:ring-1 focus:ring-[#1B4332]"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#636E72] block">Location</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full text-xs font-bold px-3 py-2 bg-[#F9F7F2] border border-[#E8E4D9] rounded-xl mt-1 focus:outline-none focus:ring-1 focus:ring-[#1B4332]"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#636E72] block">Primary Mandi Area</label>
            <input
              type="text"
              value={mandiArea}
              onChange={(e) => setMandiArea(e.target.value)}
              className="w-full text-xs font-bold px-3 py-2 bg-[#F9F7F2] border border-[#E8E4D9] rounded-xl mt-1 focus:outline-none focus:ring-1 focus:ring-[#1B4332]"
            />
          </div>
          <button
            type="button"
            id="btn-save-profile"
            onClick={handleSave}
            className="w-full py-2.5 rounded-xl bg-[#1B4332] text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer hover:bg-[#235641]"
          >
            <Save className="w-4 h-4 text-[#D4E09B]" />
            <span>Save Profile Updates</span>
          </button>
        </div>
      )}

      {/* 4. Notification Alerts Toggles */}
      <div className="bg-white rounded-2xl p-5 border border-[#E8E4D9] shadow-xs space-y-4">
        <h3 className="font-bold text-xs uppercase tracking-wider text-[#636E72]">
          Early Spoilage Alert Channels
        </h3>

        {/* WhatsApp */}
        <div className="flex items-center justify-between p-3 bg-[#F9F7F2] rounded-xl border border-[#E8E4D9]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-800">
              <MessageSquare className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#2D3436]">WhatsApp Critical Alerts</p>
              <p className="text-[10px] text-[#636E72]">Receive decay warnings & buyer offers on WhatsApp</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setWhatsappAlerts(!whatsappAlerts)}
            className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
              whatsappAlerts ? 'bg-[#1B4332]' : 'bg-[#E8E4D9]'
            }`}
          >
            <span
              className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${
                whatsappAlerts ? 'right-1' : 'left-1'
              }`}
            />
          </button>
        </div>

        {/* SMS Flash */}
        <div className="flex items-center justify-between p-3 bg-[#F9F7F2] rounded-xl border border-[#E8E4D9]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-100 flex items-center justify-center text-amber-800">
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#2D3436]">SMS Flash Notifications</p>
              <p className="text-[10px] text-[#636E72]">Offline alerts for 18h critical thresholds</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSmsCriticalAlerts(!smsCriticalAlerts)}
            className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
              smsCriticalAlerts ? 'bg-[#1B4332]' : 'bg-[#E8E4D9]'
            }`}
          >
            <span
              className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${
                smsCriticalAlerts ? 'right-1' : 'left-1'
              }`}
            />
          </button>
        </div>
      </div>

      {/* 5. Role Switcher & Sign Out */}
      <div className="bg-white rounded-2xl p-5 border border-[#E8E4D9] shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-[#2D3436]">Current Role</p>
            <p className="text-[11px] text-[#636E72] capitalize">{profile.role} Mode Active</p>
          </div>
          <button
            type="button"
            id="btn-profile-switch-role"
            onClick={onSwitchRole}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F0EEE4] text-[#1B4332] text-xs font-bold border border-[#E8E4D9] hover:bg-[#E8E4D9] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Switch to {profile.role === 'farmer' ? 'Buyer' : 'Farmer'}</span>
          </button>
        </div>

        <div className="pt-2 border-t border-[#E8E4D9]">
          <button
            type="button"
            id="btn-logout"
            onClick={onLogout}
            className="w-full py-2.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out from FasalFlow</span>
          </button>
        </div>
      </div>
    </div>
  );
};
