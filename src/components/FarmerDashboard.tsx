import React from 'react';
import {
  HarvestItem,
  UserProfile,
  WeatherData,
  RiskLevel,
} from '../types';
import {
  AlertTriangle,
  Clock,
  Thermometer,
  Droplets,
  PlusCircle,
  Store,
  Warehouse,
  ArrowRight,
  ShieldCheck,
  ChevronRight,
  MapPin,
  Flame,
  Layers,
} from 'lucide-react';

interface FarmerDashboardProps {
  profile: UserProfile;
  weather: WeatherData;
  harvests: HarvestItem[];
  onSelectHarvest: (harvest: HarvestItem) => void;
  onNavigateToAddHarvest: () => void;
  onNavigateToMarketplace: (tab?: 'storage' | 'buyers') => void;
  onCityChange: (cityName: string) => void;
}

export const FarmerDashboard: React.FC<FarmerDashboardProps> = ({
  profile,
  weather,
  harvests,
  onSelectHarvest,
  onNavigateToAddHarvest,
  onNavigateToMarketplace,
  onCityChange,
}) => {
  // Compute summary stats
  const totalQuantityKg = harvests.reduce((acc, h) => acc + h.quantity, 0);

  const safeCount = harvests.filter((h) => h.riskLevel === 'safe').length;
  const watchCount = harvests.filter((h) => h.riskLevel === 'watch').length;
  const atRiskCount = harvests.filter((h) => h.riskLevel === 'at_risk').length;
  const criticalCount = harvests.filter((h) => h.riskLevel === 'critical').length;

  const criticalHarvest = harvests.find((h) => h.riskLevel === 'critical');

  const getRiskBadge = (level: RiskLevel) => {
    switch (level) {
      case 'critical':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-black bg-red-100 text-red-700 border border-red-200 animate-pulse">
            CRITICAL
          </span>
        );
      case 'at_risk':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-orange-100 text-orange-700 border border-orange-200">
            AT RISK
          </span>
        );
      case 'watch':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
            WATCH
          </span>
        );
      case 'safe':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-green-100 text-green-800 border border-green-200">
            SAFE
          </span>
        );
    }
  };

  const formatHoursDisplay = (hours: number) => {
    if (hours <= 0) return 'Expired';
    if (hours < 24) return `${hours} hrs remaining`;
    const days = Math.floor(hours / 24);
    const remHours = hours % 24;
    return remHours > 0 ? `${days}d ${remHours}h left` : `${days} days left`;
  };

  return (
    <div className="space-y-4 pb-20 md:pb-8 max-w-4xl mx-auto px-3 sm:px-6 pt-4 font-sans text-[#2D3436]">
      {/* 1. Farmer Header & Weather Bar */}
      <div className="bg-[#1B4332] text-white rounded-3xl p-6 sm:p-7 shadow-sm border border-[#2d5d47] relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl">🌾</span>
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                  Namaste, {profile.name}
                </h1>
              </div>
              <p className="text-xs text-white/70 flex items-center gap-1.5 mt-1 font-medium">
                <MapPin className="w-3.5 h-3.5 text-[#D4E09B]" />
                <span>{profile.location}</span>
                <span className="text-white/40">·</span>
                <span className="text-[#D4E09B] font-semibold">{profile.mandiArea}</span>
              </p>
            </div>

            {/* Live Weather Widget */}
            <div className="bg-black/20 backdrop-blur-md px-4 py-2.5 rounded-full border border-white/10 flex items-center gap-3 self-start sm:self-auto">
              <div className="flex items-center gap-1.5 text-[#D4E09B]">
                <Thermometer className="w-4 h-4 text-[#D4E09B]" />
                <span className="text-sm font-bold text-white">{weather.temp}°C</span>
              </div>
              <div className="h-4 w-px bg-white/20" />
              <div className="flex items-center gap-1.5 text-white/80">
                <Droplets className="w-3.5 h-3.5 text-sky-300" />
                <span className="text-xs font-bold text-white">{weather.humidity}%</span>
                <span className="text-[10px] text-white/60">Hum</span>
              </div>
              <div className="h-4 w-px bg-white/20" />
              <select
                aria-label="Select Weather Station City"
                value={weather.city}
                onChange={(e) => onCityChange(e.target.value)}
                className="bg-[#1B4332] text-white text-xs font-semibold px-2 py-0.5 rounded-lg border border-[#3e725a] focus:outline-none cursor-pointer"
              >
                <option value="Nashik">Nashik</option>
                <option value="Indore">Indore</option>
                <option value="Pune">Pune</option>
                <option value="Guntur">Guntur</option>
                <option value="Surat">Surat</option>
              </select>
            </div>
          </div>

          {/* Weather Warning */}
          {weather.forecastWarning && (
            <div className="mt-4 bg-white/10 border border-white/15 rounded-xl p-2.5 flex items-center gap-2 text-xs text-[#D4E09B]">
              <Flame className="w-4 h-4 text-[#D4E09B] shrink-0" />
              <span className="font-semibold">{weather.forecastWarning}</span>
            </div>
          )}
        </div>
      </div>

      {/* 2. Critical Alert Banner */}
      {criticalHarvest && (
        <div
          id="critical-harvest-alert-banner"
          onClick={() => onSelectHarvest(criticalHarvest)}
          className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-center justify-between gap-4 cursor-pointer hover:bg-red-100/60 transition-all group"
        >
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 bg-red-500 rounded-full flex items-center justify-center text-white text-xl font-bold shrink-0 animate-pulse">
              ⚠️
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-sm sm:text-base text-red-800">
                  CRITICAL ALERT: {criticalHarvest.cropName}
                </h3>
                <span className="text-[10px] uppercase font-black px-2 py-0.5 rounded bg-red-200 text-red-900">
                  {criticalHarvest.hoursRemaining}h left
                </span>
              </div>
              <p className="text-xs text-red-700 mt-0.5">
                High risk of spoilage ({weather.temp}°C ambient). Action required immediately to save <strong>₹{criticalHarvest.financialValue.toLocaleString('en-IN')}</strong>.
              </p>
            </div>
          </div>
          <button
            id="btn-view-critical-details"
            className="shrink-0 hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-600 text-white text-xs font-bold shadow-xs group-hover:bg-red-700 transition-colors"
          >
            <span>Take Action</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* 3. Summary Statistics Counters */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {/* Total Harvest */}
        <div className="bg-white border border-[#E8E4D9] p-4 rounded-2xl shadow-xs">
          <p className="text-[10px] uppercase font-bold text-[#636E72] mb-1">Total Harvest</p>
          <p className="text-2xl font-bold text-[#1B4332]">
            {(totalQuantityKg / 1000).toFixed(1)}{' '}
            <span className="text-xs font-normal text-[#636E72]">Tons</span>
          </p>
          <p className="text-[10px] text-[#636E72] mt-0.5">{harvests.length} active batches</p>
        </div>

        {/* Safe */}
        <div className="bg-white border border-[#E8E4D9] p-4 rounded-2xl shadow-xs">
          <p className="text-[10px] uppercase font-bold text-[#636E72] mb-1">Safe</p>
          <p className="text-2xl font-bold text-green-600">
            {safeCount}{' '}
            <span className="text-xs font-normal text-[#636E72]">Batches</span>
          </p>
          <p className="text-[10px] text-[#636E72] mt-0.5">&gt; 72 hrs left</p>
        </div>

        {/* At Risk */}
        <div className="bg-white border border-[#E8E4D9] p-4 rounded-2xl shadow-xs">
          <p className="text-[10px] uppercase font-bold text-[#636E72] mb-1">At Risk / Watch</p>
          <p className="text-2xl font-bold text-orange-500">
            {atRiskCount + watchCount}{' '}
            <span className="text-xs font-normal text-[#636E72]">Batches</span>
          </p>
          <p className="text-[10px] text-[#636E72] mt-0.5">18–72 hrs left</p>
        </div>

        {/* Critical */}
        <div className="bg-white border border-[#E8E4D9] p-4 rounded-2xl shadow-xs">
          <p className="text-[10px] uppercase font-bold text-[#636E72] mb-1">Critical</p>
          <p className="text-2xl font-bold text-red-500">
            {criticalCount}{' '}
            <span className="text-xs font-normal text-[#636E72]">Batch</span>
          </p>
          <p className="text-[10px] text-[#636E72] mt-0.5">&lt; 18 hrs left</p>
        </div>
      </div>

      {/* 4. Quick Actions Bar */}
      <div className="bg-[#F9F7F2] p-3.5 rounded-2xl border border-[#E8E4D9]">
        <div className="flex items-center justify-between mb-2 px-1">
          <p className="text-[11px] font-bold text-[#636E72] uppercase tracking-wider">
            Quick Actions
          </p>
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          {/* Add Harvest */}
          <button
            id="quick-action-add-harvest"
            onClick={onNavigateToAddHarvest}
            className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-[#1B4332] hover:bg-[#235641] text-white font-bold text-xs shadow-xs active:scale-98 transition-all cursor-pointer"
          >
            <PlusCircle className="w-4 h-4 text-[#D4E09B]" />
            <span>+ Add Harvest</span>
          </button>

          {/* Find Storage */}
          <button
            id="quick-action-find-storage"
            onClick={() => onNavigateToMarketplace('storage')}
            className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-white hover:bg-[#F9F7F2] border border-[#1B4332] text-[#1B4332] font-bold text-xs shadow-xs active:scale-98 transition-all cursor-pointer"
          >
            <Warehouse className="w-4 h-4 text-[#1B4332]" />
            <span>Find Storage</span>
          </button>

          {/* Find Buyer */}
          <button
            id="quick-action-find-buyer"
            onClick={() => onNavigateToMarketplace('buyers')}
            className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-white hover:bg-[#F9F7F2] border border-[#E8E4D9] text-[#2D3436] font-bold text-xs shadow-xs active:scale-98 transition-all cursor-pointer"
          >
            <Store className="w-4 h-4 text-[#636E72]" />
            <span>Find Buyer</span>
          </button>
        </div>
      </div>

      {/* 5. Recent Harvests List */}
      <div className="bg-white border border-[#E8E4D9] rounded-2xl shadow-xs p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-base text-[#1B4332]">Recent Harvest Batches</h3>
            <p className="text-xs text-[#636E72]">Live shelf-life countdown and storage status</p>
          </div>
          <button
            id="btn-add-harvest-inline"
            onClick={onNavigateToAddHarvest}
            className="text-xs font-bold text-[#1B4332] underline hover:opacity-80 cursor-pointer"
          >
            + Add New
          </button>
        </div>

        <div className="space-y-2.5">
          {harvests.map((harvest) => {
            const isCritical = harvest.riskLevel === 'critical';

            return (
              <div
                key={harvest.id}
                id={`harvest-card-${harvest.id}`}
                onClick={() => onSelectHarvest(harvest)}
                className={`flex items-center justify-between p-3.5 rounded-xl border transition-all cursor-pointer hover:border-[#1B4332]/50 ${
                  isCritical
                    ? 'bg-red-50/40 border-red-200'
                    : 'bg-[#F9F7F2] border-[#E8E4D9]'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 bg-white rounded-xl border border-[#E8E4D9] flex items-center justify-center text-xl shrink-0">
                    {harvest.cropIcon}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#2D3436]">{harvest.cropName}</p>
                    <p className="text-[11px] text-[#636E72]">
                      {harvest.quantity} kg · Storage: <strong className="capitalize text-[#2D3436]">{harvest.storageType}</strong> · {harvest.location.split(',')[0]}
                    </p>
                  </div>
                </div>

                <div className="text-right flex items-center gap-3">
                  <div>
                    {getRiskBadge(harvest.riskLevel)}
                    <p className="text-[10px] font-bold text-[#636E72] mt-0.5">
                      {formatHoursDisplay(harvest.hoursRemaining)}
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#636E72]" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
