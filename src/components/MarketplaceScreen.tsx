import React, { useState } from 'react';
import {
  BuyerListing,
  ColdStorageFacility,
  HarvestItem,
  UserRole,
} from '../types';
import { COLD_STORAGES, BUYER_LISTINGS } from '../data/mockData';
import {
  Warehouse,
  Store,
  MapPin,
  Phone,
  Navigation as NavIcon,
  Star,
  ShieldCheck,
  CheckCircle2,
  Filter,
  ArrowRight,
  Zap,
  Clock,
  Sparkles,
  Search,
  IndianRupee,
} from 'lucide-react';

interface MarketplaceScreenProps {
  initialTab?: 'storage' | 'buyers';
  userRole: UserRole;
  activeHarvests: HarvestItem[];
  onOpenTransaction: (item: BuyerListing | ColdStorageFacility, type: 'buyer' | 'storage', harvest?: HarvestItem) => void;
  onUrgentListingCreated?: (harvest: HarvestItem) => void;
}

export const MarketplaceScreen: React.FC<MarketplaceScreenProps> = ({
  initialTab = 'storage',
  userRole,
  activeHarvests,
  onOpenTransaction,
}) => {
  const [activeTab, setActiveTab] = useState<'storage' | 'buyers'>(initialTab);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'distance' | 'price' | 'rating'>('distance');

  // Filtered Cold Storages
  const filteredStorages = COLD_STORAGES.filter((s) =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.location.toLowerCase().includes(searchQuery.toLowerCase())
  ).sort((a, b) => {
    if (sortBy === 'distance') return a.distanceKm - b.distanceKm;
    if (sortBy === 'price') return a.pricePerQuintalPerMonth - b.pricePerQuintalPerMonth;
    return b.rating - a.rating;
  });

  // Filtered Buyers
  const filteredBuyers = BUYER_LISTINGS.filter((b) => {
    const matchesSearch =
      b.buyerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.cropNeeded.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  }).sort((a, b) => {
    if (sortBy === 'distance') return a.distanceKm - b.distanceKm;
    if (sortBy === 'price') return b.offeredPricePerKg - a.offeredPricePerKg;
    return b.rating - a.rating;
  });

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-6 py-4 pb-24 md:pb-12 space-y-4 font-sans text-[#2D3436]">
      {/* Header & Tabs */}
      <div className="bg-white rounded-2xl p-5 border border-[#E8E4D9] shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl">🏪</span>
              <h1 className="text-lg sm:text-xl font-bold text-[#1B4332]">Action Marketplace</h1>
            </div>
            <p className="text-xs text-[#636E72] mt-0.5">
              Connect directly with verified Cold Storages & Mandi Wholesalers within 20 km
            </p>
          </div>

          {/* Tab Switcher */}
          <div className="flex bg-[#F0EEE4] p-1.5 rounded-xl border border-[#E8E4D9] self-start sm:self-auto">
            <button
              id="tab-cold-storage"
              onClick={() => setActiveTab('storage')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'storage'
                  ? 'bg-white text-[#1B4332] shadow-xs ring-1 ring-[#E8E4D9]'
                  : 'text-[#636E72] hover:text-[#2D3436]'
              }`}
            >
              <Warehouse className="w-4 h-4 text-[#1B4332]" />
              <span>Cold Storage ({COLD_STORAGES.length})</span>
            </button>

            <button
              id="tab-buyers"
              onClick={() => setActiveTab('buyers')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'buyers'
                  ? 'bg-white text-[#1B4332] shadow-xs ring-1 ring-[#E8E4D9]'
                  : 'text-[#636E72] hover:text-[#2D3436]'
              }`}
            >
              <Store className="w-4 h-4 text-[#1B4332]" />
              <span>Mandi Buyers ({BUYER_LISTINGS.length})</span>
            </button>
          </div>
        </div>

        {/* Search and Sort Filter Bar */}
        <div className="flex flex-col sm:flex-row items-center gap-2 pt-2 border-t border-[#E8E4D9]">
          <div className="relative w-full sm:flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#636E72]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={activeTab === 'storage' ? 'Search facility or area...' : 'Search buyer, crop (Tomatoes, Grapes)...'}
              className="w-full text-xs font-medium pl-9 pr-3 py-2 bg-[#F9F7F2] border border-[#E8E4D9] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#1B4332]"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="flex items-center gap-1 bg-[#F9F7F2] px-3 py-1.5 rounded-xl border border-[#E8E4D9] text-xs w-full sm:w-auto justify-between">
              <span className="text-[#636E72] text-[11px] font-semibold">Sort by:</span>
              <select
                aria-label="Sort marketplace options"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent font-bold text-[#1B4332] focus:outline-none cursor-pointer text-xs"
              >
                <option value="distance">Nearest First (km)</option>
                <option value="price">{activeTab === 'storage' ? 'Lowest Price' : 'Highest Offer Price'}</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* ======================================================================= */}
      {/* TAB 1: COLD STORAGE LIST */}
      {/* ======================================================================= */}
      {activeTab === 'storage' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1 text-xs text-[#636E72]">
            <span>Showing verified refrigeration facilities</span>
            <span className="font-semibold">{filteredStorages.length} facilities ready</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {filteredStorages.map((facility) => (
              <div
                key={facility.id}
                id={`storage-card-${facility.id}`}
                className="bg-white rounded-2xl p-5 border border-[#E8E4D9] shadow-xs hover:border-[#1B4332]/50 hover:shadow-sm transition-all flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5">
                      <div className="w-10 h-10 rounded-xl bg-[#F0EEE4] border border-[#E8E4D9] flex items-center justify-center text-[#1B4332] shrink-0 font-bold text-lg">
                        🏬
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h3 className="font-bold text-sm text-[#2D3436] leading-tight">
                            {facility.name}
                          </h3>
                          {facility.verified && (
                            <ShieldCheck className="w-3.5 h-3.5 text-[#1B4332] shrink-0" title="APMC Verified" />
                          )}
                        </div>
                        <p className="text-[11px] text-[#636E72] flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3 text-[#636E72]" />
                          <span>{facility.location}</span>
                          <strong className="text-[#1B4332] font-bold">({facility.distanceKm} km)</strong>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 bg-[#F9F7F2] px-2 py-0.5 rounded-lg border border-[#E8E4D9] shrink-0">
                      <Star className="w-3 h-3 text-amber-500 fill-amber-400" />
                      <span className="text-xs font-bold text-[#2D3436]">{facility.rating}</span>
                    </div>
                  </div>

                  {/* Facility Specs */}
                  <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-[#E8E4D9] text-center">
                    <div className="bg-[#F9F7F2] p-2 rounded-xl border border-[#E8E4D9]">
                      <span className="text-[10px] text-[#636E72] font-semibold block">Available</span>
                      <span className="text-xs font-bold text-[#1B4332]">
                        {facility.availableCapacityQuintals} Q
                      </span>
                    </div>
                    <div className="bg-[#F9F7F2] p-2 rounded-xl border border-[#E8E4D9]">
                      <span className="text-[10px] text-[#636E72] font-semibold block">Temp Maintained</span>
                      <span className="text-xs font-bold text-[#1B4332]">
                        {facility.tempMaintained}°C
                      </span>
                    </div>
                    <div className="bg-[#F9F7F2] p-2 rounded-xl border border-[#E8E4D9]">
                      <span className="text-[10px] text-[#636E72] font-semibold block">Rate</span>
                      <span className="text-xs font-bold text-[#2D3436]">
                        ₹{(facility.pricePerQuintalPerMonth / 100).toFixed(2)}/kg
                      </span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-2 border-t border-[#E8E4D9] flex items-center gap-2">
                  <a
                    href={`tel:${facility.phone}`}
                    className="p-2.5 rounded-xl bg-[#F0EEE4] hover:bg-[#E8E4D9] text-[#1B4332] flex items-center justify-center transition-colors"
                    title="Call Facility Manager"
                  >
                    <Phone className="w-4 h-4 text-[#1B4332]" />
                  </a>

                  <button
                    type="button"
                    onClick={() => alert(`Opening Google Maps Navigation to ${facility.name} (${facility.distanceKm} km away)`)}
                    className="p-2.5 rounded-xl bg-[#F0EEE4] hover:bg-[#E8E4D9] text-[#1B4332] flex items-center justify-center transition-colors"
                    title="Navigate on GPS"
                  >
                    <NavIcon className="w-4 h-4 text-[#1B4332]" />
                  </button>

                  <button
                    type="button"
                    id={`btn-book-storage-${facility.id}`}
                    onClick={() => onOpenTransaction(facility, 'storage', activeHarvests[0])}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-[#1B4332] hover:bg-[#235641] text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all active:scale-98 cursor-pointer shadow-xs"
                  >
                    <span>Book Space</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#D4E09B]" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ======================================================================= */}
      {/* TAB 2: BUYERS LIST */}
      {/* ======================================================================= */}
      {activeTab === 'buyers' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1 text-xs text-[#636E72]">
            <span>Verified Mandi Wholesalers & Food Processors</span>
            <span className="font-semibold">{filteredBuyers.length} buyers active</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {filteredBuyers.map((buyer) => (
              <div
                key={buyer.id}
                id={`buyer-card-${buyer.id}`}
                className="bg-white rounded-2xl p-5 border border-[#E8E4D9] shadow-xs hover:border-[#1B4332]/50 hover:shadow-sm transition-all flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5">
                      <div className="w-10 h-10 rounded-xl bg-[#F0EEE4] border border-[#E8E4D9] flex items-center justify-center text-xl shrink-0">
                        {buyer.cropIcon}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h3 className="font-bold text-sm text-[#2D3436] leading-tight">
                            {buyer.buyerName}
                          </h3>
                          {buyer.verified && (
                            <ShieldCheck className="w-3.5 h-3.5 text-[#1B4332] shrink-0" title="APMC Verified" />
                          )}
                        </div>
                        <p className="text-[11px] text-[#636E72] font-medium">{buyer.companyName}</p>
                        <p className="text-[10px] text-[#636E72] flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3 text-[#636E72]" />
                          <span>{buyer.location}</span>
                          <strong className="text-[#1B4332]">({buyer.distanceKm} km)</strong>
                        </p>
                      </div>
                    </div>

                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#F0EEE4] text-[#1B4332]">
                      {buyer.buyerType}
                    </span>
                  </div>

                  {/* Buyer Procurement Specs */}
                  <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-[#E8E4D9] text-center">
                    <div className="bg-[#F9F7F2] p-2 rounded-xl border border-[#E8E4D9]">
                      <span className="text-[10px] text-[#636E72] font-semibold block">Offered Price</span>
                      <span className="text-sm font-bold text-[#1B4332]">
                        ₹{buyer.offeredPricePerKg}/kg
                      </span>
                    </div>
                    <div className="bg-[#F9F7F2] p-2 rounded-xl border border-[#E8E4D9]">
                      <span className="text-[10px] text-[#636E72] font-semibold block">Min Lot</span>
                      <span className="text-xs font-bold text-[#2D3436]">
                        {buyer.minQuantityKg} kg
                      </span>
                    </div>
                    <div className="bg-[#F9F7F2] p-2 rounded-xl border border-[#E8E4D9]">
                      <span className="text-[10px] text-[#636E72] font-semibold block">Settlement</span>
                      <span className="text-[11px] font-bold text-[#2D3436] truncate block">
                        {buyer.paymentTerm}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-2 border-t border-[#E8E4D9] flex items-center gap-2">
                  <a
                    href={`tel:${buyer.phone}`}
                    className="p-2.5 rounded-xl bg-[#F0EEE4] hover:bg-[#E8E4D9] text-[#1B4332] flex items-center justify-center transition-colors"
                    title="Call Buyer"
                  >
                    <Phone className="w-4 h-4 text-[#1B4332]" />
                  </a>

                  <button
                    type="button"
                    id={`btn-interest-buyer-${buyer.id}`}
                    onClick={() => onOpenTransaction(buyer, 'buyer', activeHarvests[0])}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-[#1B4332] hover:bg-[#235641] text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all active:scale-98 cursor-pointer shadow-xs"
                  >
                    <span>I'm Interested · Send Offer</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#D4E09B]" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
