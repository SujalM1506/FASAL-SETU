import React, { useState } from 'react';
import { CROPS, calculateShelfLife } from '../utils/shelfLifeCalculator';
import { StorageType, HarvestItem, WeatherData } from '../types';
import {
  Sparkles,
  Calendar,
  Warehouse,
  MapPin,
  Clock,
  ArrowRight,
  Info,
  Thermometer,
  Droplets,
  Scale,
  Sun,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';

interface AddHarvestScreenProps {
  weather: WeatherData;
  onHarvestCalculated: (harvest: HarvestItem) => void;
  onCancel?: () => void;
}

export const AddHarvestScreen: React.FC<AddHarvestScreenProps> = ({
  weather,
  onHarvestCalculated,
  onCancel,
}) => {
  const [selectedCropId, setSelectedCropId] = useState<string>('tomatoes');
  const [quantity, setQuantity] = useState<number>(1000);
  const [unit, setUnit] = useState<'kg' | 'quintals'>('kg');
  const [harvestDate, setHarvestDate] = useState<string>(() => {
    const d = new Date();
    d.setHours(d.getHours() - 12);
    return d.toISOString().slice(0, 16); // YYYY-MM-DDTHH:mm
  });
  const [storageType, setStorageType] = useState<StorageType>('open');
  const [location, setLocation] = useState<string>(`${weather.city} Farm Shed, ${weather.state}`);
  const [isGpsLocating, setIsGpsLocating] = useState(false);

  const selectedCrop = CROPS.find((c) => c.id === selectedCropId) || CROPS[0];

  const handleGpsDetect = () => {
    setIsGpsLocating(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocation(`Plot 7, Near ${weather.city} Mandi (${pos.coords.latitude.toFixed(2)}°N)`);
          setIsGpsLocating(false);
        },
        () => {
          setLocation(`Field Sector 4, ${weather.city}, ${weather.state}`);
          setIsGpsLocating(false);
        }
      );
    } else {
      setLocation(`Field Sector 4, ${weather.city}, ${weather.state}`);
      setIsGpsLocating(false);
    }
  };

  const handleCheckShelfLife = (e: React.FormEvent) => {
    e.preventDefault();
    const qtyInKg = unit === 'quintals' ? quantity * 100 : quantity;
    const analysis = calculateShelfLife(
      selectedCropId,
      qtyInKg,
      harvestDate,
      storageType,
      weather.temp,
      weather.humidity
    );

    const newHarvest: HarvestItem = {
      id: `harv_${Date.now()}`,
      farmerId: 'farmer_101',
      cropId: selectedCrop.id,
      cropName: selectedCrop.name,
      cropIcon: selectedCrop.icon,
      quantity: qtyInKg,
      quantityUnit: 'kg',
      harvestDate,
      storageType,
      location,
      temp: weather.temp,
      humidity: weather.humidity,
      initialHoursRemaining: analysis.initialHours,
      hoursRemaining: analysis.hoursRemaining,
      riskLevel: analysis.riskLevel,
      riskReasons: analysis.riskReasons,
      recommendedAction: analysis.recommendedAction,
      financialValue: analysis.financialValue,
      urgencyStatus: analysis.riskLevel === 'critical' ? 'distress_sale' : 'normal',
      createdAt: new Date().toISOString(),
    };

    onHarvestCalculated(newHarvest);
  };

  return (
    <div className="max-w-2xl mx-auto px-3 sm:px-6 py-4 pb-24 md:pb-12 space-y-4 font-sans text-[#2D3436]">
      {/* Title Header */}
      <div className="bg-white rounded-2xl p-5 border border-[#E8E4D9] shadow-xs">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl">🧺</span>
              <h1 className="text-lg sm:text-xl font-bold text-[#1B4332]">Add Harvest Batch</h1>
            </div>
            <p className="text-xs text-[#636E72] mt-0.5">
              Input crop parameters to compute live decay risk & remaining shelf-life
            </p>
          </div>

          <div className="bg-[#F0EEE4] border border-[#E8E4D9] px-3 py-1.5 rounded-xl text-right">
            <span className="text-[10px] uppercase font-bold text-[#636E72] block">Current Weather</span>
            <span className="text-xs font-bold text-[#1B4332]">
              {weather.temp}°C · {weather.humidity}% Hum
            </span>
          </div>
        </div>
      </div>

      {/* Main Add Harvest Form */}
      <form onSubmit={handleCheckShelfLife} className="space-y-4">
        {/* 1. Crop Selection */}
        <div className="bg-white rounded-2xl p-5 border border-[#E8E4D9] shadow-xs">
          <label className="block text-xs font-bold text-[#636E72] uppercase tracking-wider mb-3">
            1. Select Produce / Crop
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {CROPS.map((crop) => {
              const isSelected = selectedCropId === crop.id;
              return (
                <button
                  type="button"
                  key={crop.id}
                  id={`select-crop-${crop.id}`}
                  onClick={() => setSelectedCropId(crop.id)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'border-[#1B4332] bg-[#F9F7F2] shadow-xs ring-1 ring-[#1B4332]'
                      : 'border-[#E8E4D9] bg-[#FDFBF7] hover:border-[#1B4332]/40'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl">{crop.icon}</span>
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-[#1B4332]" />}
                  </div>
                  <div>
                    <p className="font-bold text-xs text-[#2D3436] leading-tight">
                      {crop.name}
                    </p>
                    <p className="text-[10px] text-[#636E72] mt-0.5">{crop.nameHi}</p>
                    <p className="text-[10px] font-semibold text-[#1B4332] mt-1">
                      ₹{crop.avgPricePerKg}/kg avg
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Quantity & Unit */}
        <div className="bg-white rounded-2xl p-5 border border-[#E8E4D9] shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-bold text-[#636E72] uppercase tracking-wider">
              2. Total Harvested Quantity
            </label>
            <div className="flex bg-[#F0EEE4] p-1 rounded-xl border border-[#E8E4D9]">
              <button
                type="button"
                onClick={() => setUnit('kg')}
                className={`px-2.5 py-0.5 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                  unit === 'kg' ? 'bg-white text-[#1B4332] shadow-xs' : 'text-[#636E72]'
                }`}
              >
                Kilograms (kg)
              </button>
              <button
                type="button"
                onClick={() => setUnit('quintals')}
                className={`px-2.5 py-0.5 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                  unit === 'quintals' ? 'bg-white text-[#1B4332] shadow-xs' : 'text-[#636E72]'
                }`}
              >
                Quintals (Q)
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <input
                type="number"
                id="input-harvest-quantity"
                min="10"
                max="50000"
                step="10"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                className="w-full text-base font-bold px-4 py-2.5 bg-[#F9F7F2] border border-[#E8E4D9] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#1B4332]"
                required
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-[#636E72]">
                {unit}
              </span>
            </div>

            {/* Approximate Value */}
            <div className="bg-[#F9F7F2] px-4 py-2 rounded-xl border border-[#E8E4D9] shrink-0 text-right">
              <span className="text-[10px] text-[#636E72] block font-semibold">Estimated Value</span>
              <span className="text-sm font-bold text-[#1B4332]">
                ₹{(
                  (unit === 'quintals' ? quantity * 100 : quantity) * selectedCrop.avgPricePerKg
                ).toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        </div>

        {/* 3. Harvest Date & Time */}
        <div className="bg-white rounded-2xl p-5 border border-[#E8E4D9] shadow-xs">
          <label className="block text-xs font-bold text-[#636E72] uppercase tracking-wider mb-2">
            3. Harvest Date & Time (Plucking Time)
          </label>
          <div className="relative">
            <input
              type="datetime-local"
              id="input-harvest-date"
              value={harvestDate}
              onChange={(e) => setHarvestDate(e.target.value)}
              className="w-full text-xs font-bold px-4 py-2.5 bg-[#F9F7F2] border border-[#E8E4D9] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#1B4332]"
              required
            />
          </div>
          <p className="text-[11px] text-[#636E72] mt-1.5">
            Elapsed time determines initial enzyme breakdown & fungal growth velocity.
          </p>
        </div>

        {/* 4. Storage Type */}
        <div className="bg-white rounded-2xl p-5 border border-[#E8E4D9] shadow-xs">
          <label className="block text-xs font-bold text-[#636E72] uppercase tracking-wider mb-2">
            4. Current Storage Condition
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {/* Open Storage */}
            <button
              type="button"
              id="storage-type-open"
              onClick={() => setStorageType('open')}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                storageType === 'open'
                  ? 'border-red-500 bg-red-50/50 ring-1 ring-red-400'
                  : 'border-[#E8E4D9] bg-[#FDFBF7] hover:border-[#1B4332]/40'
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <Sun className="w-4 h-4 text-red-500" />
                <span className="font-bold text-xs text-[#2D3436]">Open Field / Shed</span>
              </div>
              <p className="text-[10px] text-[#636E72]">Uncovered ambient airflow. Fastest decay rate.</p>
            </button>

            {/* Room Storage */}
            <button
              type="button"
              id="storage-type-room"
              onClick={() => setStorageType('room')}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                storageType === 'room'
                  ? 'border-amber-500 bg-amber-50/50 ring-1 ring-amber-400'
                  : 'border-[#E8E4D9] bg-[#FDFBF7] hover:border-[#1B4332]/40'
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <Warehouse className="w-4 h-4 text-amber-600" />
                <span className="font-bold text-xs text-[#2D3436]">Room / Godown</span>
              </div>
              <p className="text-[10px] text-[#636E72]">Shaded indoor room. Moderate ambient protection.</p>
            </button>

            {/* Cold Storage */}
            <button
              type="button"
              id="storage-type-cold"
              onClick={() => setStorageType('cold')}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                storageType === 'cold'
                  ? 'border-[#1B4332] bg-[#F9F7F2] ring-1 ring-[#1B4332]'
                  : 'border-[#E8E4D9] bg-[#FDFBF7] hover:border-[#1B4332]/40'
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <Thermometer className="w-4 h-4 text-[#1B4332]" />
                <span className="font-bold text-xs text-[#2D3436]">Cold Storage</span>
              </div>
              <p className="text-[10px] text-[#636E72]">Chilled & humidity controlled. Longest lifespan.</p>
            </button>
          </div>
        </div>

        {/* 5. Location */}
        <div className="bg-white rounded-2xl p-5 border border-[#E8E4D9] shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-bold text-[#636E72] uppercase tracking-wider">
              5. Farm / Storage Location
            </label>
            <button
              type="button"
              id="btn-detect-gps"
              onClick={handleGpsDetect}
              disabled={isGpsLocating}
              className="text-[11px] font-bold text-[#1B4332] flex items-center gap-1 bg-[#F0EEE4] px-2.5 py-1 rounded-lg border border-[#E8E4D9] cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>{isGpsLocating ? 'Detecting GPS...' : 'Use Current GPS'}</span>
            </button>
          </div>
          <input
            type="text"
            id="input-harvest-location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full text-xs font-bold px-4 py-2.5 bg-[#F9F7F2] border border-[#E8E4D9] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#1B4332]"
            placeholder="e.g. Nashik Farm, Maharashtra"
            required
          />
        </div>

        {/* CTA: Check Shelf Life */}
        <div className="pt-2">
          <button
            type="submit"
            id="btn-check-shelf-life-submit"
            className="w-full py-3.5 px-6 rounded-xl bg-[#1B4332] hover:bg-[#235641] active:scale-[0.99] text-white font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#D4E09B]" />
            <span>Check Shelf Life & Risk Analysis</span>
            <ArrowRight className="w-4 h-4 text-[#D4E09B]" />
          </button>
        </div>
      </form>
    </div>
  );
};
