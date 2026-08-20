import React, { useState, useEffect } from 'react';
import { HarvestItem } from '../types';
import {
  Clock,
  AlertTriangle,
  Flame,
  Thermometer,
  Droplets,
  Warehouse,
  Store,
  Zap,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  ChevronLeft,
  Share2,
  BellRing,
  IndianRupee,
  HelpCircle,
  TrendingDown,
  Info,
} from 'lucide-react';

interface ShelfLifeResultScreenProps {
  harvest: HarvestItem;
  onBack: () => void;
  onFindStorage: (harvest: HarvestItem) => void;
  onFindBuyer: (harvest: HarvestItem) => void;
  onSellUrgently: (harvest: HarvestItem) => void;
}

export const ShelfLifeResultScreen: React.FC<ShelfLifeResultScreenProps> = ({
  harvest,
  onBack,
  onFindStorage,
  onFindBuyer,
  onSellUrgently,
}) => {
  // Live seconds countdown ticker
  const [secondsRemaining, setSecondsRemaining] = useState<number>(() => {
    return harvest.hoursRemaining * 3600;
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = Math.floor(secondsRemaining / 3600);
  const minutes = Math.floor((secondsRemaining % 3600) / 60);
  const seconds = secondsRemaining % 60;

  const isCritical = harvest.riskLevel === 'critical';
  const isAtRisk = harvest.riskLevel === 'at_risk';
  const isWatch = harvest.riskLevel === 'watch';
  const isSafe = harvest.riskLevel === 'safe';

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-6 py-4 pb-24 md:pb-12 space-y-4 font-sans text-[#2D3436]">
      {/* Top Back Navigation Bar */}
      <div className="flex items-center justify-between">
        <button
          id="btn-back-to-dashboard"
          onClick={onBack}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#E8E4D9] text-xs font-bold text-[#1B4332] hover:bg-[#F9F7F2] shadow-xs cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold text-[#636E72]">Live Prediction Engine</span>
          <span className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
        </div>
      </div>

      {/* ========================================================================= */}
      {/* HERO SECTION: SHELF-LIFE RESULT INTERACTION (Natural Tones Slate Style) */}
      {/* ========================================================================= */}
      <div
        id="hero-shelf-life-card"
        className="bg-[#2D3436] text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden border border-[#3e4749]"
      >
        {/* Glow ambient background */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-red-500/20 rounded-full -mr-16 -mt-16 blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col h-full">
          {/* Header */}
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">
                Shelf-Life Result
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold mt-1 text-white">
                {harvest.cropIcon} {harvest.cropName}
              </h2>
              <p className="text-xs text-white/60 mt-0.5">
                Batch #{harvest.id.slice(-4)} · {harvest.quantity.toLocaleString('en-IN')} kg · Valued at ₹{harvest.financialValue.toLocaleString('en-IN')}
              </p>
            </div>

            <div className={`px-3 py-1 text-white text-[10px] font-black rounded-full uppercase tracking-wider ${
              isCritical
                ? 'bg-red-500 animate-pulse'
                : isAtRisk
                ? 'bg-orange-500'
                : isWatch
                ? 'bg-amber-500'
                : 'bg-green-600'
            }`}>
              {harvest.riskLevel}
            </div>
          </div>

          {/* Large Countdown display */}
          <div className="text-center py-6 border-y border-white/10 my-2">
            <p className="text-[10px] text-white/60 uppercase font-bold tracking-widest mb-2">
              Remaining Time
            </p>
            <p className="text-5xl sm:text-6xl font-black text-white tracking-tight font-mono">
              {hours.toString().padStart(2, '0')}:{minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')}
            </p>
            <p className="text-xs text-red-400 font-bold mt-2 tracking-wide">
              {isCritical ? '⚠️ -5 HOURS vs OPTIMAL SHELF LIFE' : 'PREDICTED UNDER AMBIENT CONDITIONS'}
            </p>

            {/* Condition Metadata Pills */}
            <div className="inline-flex items-center gap-3 bg-white/10 px-4 py-1.5 rounded-full text-xs font-semibold text-white/90 mt-4">
              <span>{harvest.temp}°C</span>
              <span>·</span>
              <span>{harvest.humidity}% Humidity</span>
              <span>·</span>
              <span className="capitalize">{harvest.storageType} Storage</span>
            </div>
          </div>

          {/* Risk Factors & Explainable Reasons */}
          <div className="space-y-4 my-4">
            <div>
              <p className="text-[10px] font-bold uppercase text-white/40 mb-2">
                Why is the Risk {isCritical ? 'High' : 'Elevated'}?
              </p>
              <div className="space-y-1.5 bg-black/20 p-3 rounded-xl border border-white/5">
                {harvest.riskReasons.map((reason, idx) => (
                  <div key={idx} className="flex items-start justify-between text-xs gap-2 py-0.5">
                    <span className="text-white/80">{reason}</span>
                    <span className={`font-bold shrink-0 ${isCritical ? 'text-red-400' : 'text-[#D4E09B]'}`}>
                      {isCritical ? 'High Decay' : 'Impact'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Action */}
            <div className="p-4 bg-white/5 rounded-xl border border-white/10">
              <p className="text-xs font-bold text-[#D4E09B] mb-1">Recommended Action</p>
              <p className="text-xs leading-relaxed text-white/80">
                {harvest.recommendedAction}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <button
              type="button"
              id="btn-action-find-storage"
              onClick={() => onFindStorage(harvest)}
              className="py-3 px-3 bg-white/10 hover:bg-white/15 border border-white/20 text-white rounded-xl font-bold text-xs uppercase transition-colors cursor-pointer flex items-center justify-center gap-1.5"
            >
              <Warehouse className="w-4 h-4 text-[#D4E09B]" />
              <span>Find Storage</span>
            </button>

            <button
              type="button"
              id="btn-action-find-buyer"
              onClick={() => onFindBuyer(harvest)}
              className="py-3 px-3 bg-[#D4E09B] hover:bg-[#c2ce89] text-[#1B4332] rounded-xl font-black text-xs uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow-sm"
            >
              <Store className="w-4 h-4 text-[#1B4332]" />
              <span>Find Buyers</span>
            </button>

            <button
              type="button"
              id="btn-action-sell-urgently"
              onClick={() => onSellUrgently(harvest)}
              className="py-3 px-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold text-xs uppercase transition-colors cursor-pointer flex items-center justify-center gap-1.5"
            >
              <Zap className="w-4 h-4 text-yellow-300" />
              <span>Sell Urgently</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
