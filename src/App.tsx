import React, { useState } from 'react';
import {
  ActiveTab,
  Navigation,
} from './components/Navigation';
import { LoginScreen } from './components/LoginScreen';
import { FarmerDashboard } from './components/FarmerDashboard';
import { AddHarvestScreen } from './components/AddHarvestScreen';
import { ShelfLifeResultScreen } from './components/ShelfLifeResultScreen';
import { MarketplaceScreen } from './components/MarketplaceScreen';
import { TransactionModal } from './components/TransactionModal';
import { ProfileScreen } from './components/ProfileScreen';
import {
  BuyerListing,
  ColdStorageFacility,
  HarvestItem,
  TransactionOffer,
  UserProfile,
  UserRole,
  WeatherData,
} from './types';
import {
  CITIES_WEATHER,
  INITIAL_BUYER_PROFILE,
  INITIAL_FARMER_PROFILE,
  INITIAL_HARVESTS,
  INITIAL_WEATHER,
  BUYER_LISTINGS,
} from './data/mockData';
import {
  Smartphone,
  Monitor,
  CheckCircle2,
  Zap,
} from 'lucide-react';

export default function App() {
  // App state
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [userRole, setUserRole] = useState<UserRole>('farmer');
  const [farmerProfile, setFarmerProfile] = useState<UserProfile>(INITIAL_FARMER_PROFILE);
  const [buyerProfile, setBuyerProfile] = useState<UserProfile>(INITIAL_BUYER_PROFILE);
  const [weather, setWeather] = useState<WeatherData>(INITIAL_WEATHER);
  const [harvests, setHarvests] = useState<HarvestItem[]>(INITIAL_HARVESTS);
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [language, setLanguage] = useState<'en' | 'hi' | 'mr'>('en');

  // Screen flow control
  const [selectedHarvestForResult, setSelectedHarvestForResult] = useState<HarvestItem | null>(null);
  const [isAddHarvestMode, setIsAddHarvestMode] = useState(false);
  const [marketplaceInitialTab, setMarketplaceInitialTab] = useState<'storage' | 'buyers'>('storage');

  // Transaction Modal state
  const [isTransactionOpen, setIsTransactionOpen] = useState(false);
  const [transactionTarget, setTransactionTarget] = useState<BuyerListing | ColdStorageFacility | null>(null);
  const [transactionTargetType, setTransactionTargetType] = useState<'buyer' | 'storage'>('buyer');
  const [transactionHarvest, setTransactionHarvest] = useState<HarvestItem | null>(null);

  // Device Frame View Switcher (for desktop testing preview)
  const [isPhoneFrame, setIsPhoneFrame] = useState(false);

  // Toast feedback state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 3500);
  };

  const currentProfile = userRole === 'farmer' ? farmerProfile : buyerProfile;
  const criticalCount = harvests.filter((h) => h.riskLevel === 'critical').length;

  const handleLogin = (role: UserRole, name: string, phone: string, location: string) => {
    setUserRole(role);
    if (role === 'farmer') {
      setFarmerProfile((prev) => ({ ...prev, name, phone, location }));
    } else {
      setBuyerProfile((prev) => ({ ...prev, name, phone, location }));
    }
    setIsLoggedIn(true);
    setActiveTab('home');
    showToast(`Logged in as ${name} (${role === 'farmer' ? 'Farmer' : 'Buyer'})`);
  };

  const handleToggleRole = () => {
    const nextRole: UserRole = userRole === 'farmer' ? 'buyer' : 'farmer';
    setUserRole(nextRole);
    setSelectedHarvestForResult(null);
    setIsAddHarvestMode(false);
    showToast(`Switched view to ${nextRole === 'farmer' ? '👨‍🌾 Farmer' : '🏬 Buyer'}`);
  };

  const handleCityChange = (cityName: string) => {
    const newW = CITIES_WEATHER[cityName] || INITIAL_WEATHER;
    setWeather(newW);
    showToast(`Updated weather station to ${cityName} (${newW.temp}°C, ${newW.humidity}%)`);
  };

  const handleSelectHarvest = (harvest: HarvestItem) => {
    setSelectedHarvestForResult(harvest);
    setIsAddHarvestMode(false);
  };

  const handleHarvestCalculated = (newHarvest: HarvestItem) => {
    setHarvests((prev) => [newHarvest, ...prev]);
    setSelectedHarvestForResult(newHarvest);
    setIsAddHarvestMode(false);
    showToast(`Calculated shelf-life for ${newHarvest.cropName}: ${newHarvest.hoursRemaining}h remaining`);
  };

  const handleOpenTransaction = (
    item: BuyerListing | ColdStorageFacility,
    type: 'buyer' | 'storage',
    harvest?: HarvestItem
  ) => {
    setTransactionTarget(item);
    setTransactionTargetType(type);
    setTransactionHarvest(harvest || harvests[0] || null);
    setIsTransactionOpen(true);
  };

  const handleConfirmTransaction = (offer: TransactionOffer) => {
    // Update profile saved metrics
    if (userRole === 'farmer') {
      setFarmerProfile((prev) => ({
        ...prev,
        lossPreventedRupees: prev.lossPreventedRupees + (offer.lossPreventedValue || 0),
        successfulDeals: prev.successfulDeals + 1,
      }));
    } else {
      setBuyerProfile((prev) => ({
        ...prev,
        lossPreventedRupees: prev.lossPreventedRupees + (offer.lossPreventedValue || 0),
        successfulDeals: prev.successfulDeals + 1,
      }));
    }
    showToast(`Transaction verified! Token #${offer.receiptNumber}`);
  };

  // If user is not logged in, show Screen 1: Landing / Login
  if (!isLoggedIn) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2D3436] font-sans flex flex-col justify-between selection:bg-[#D4E09B]">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-[#1B4332] text-white px-4 py-2.5 rounded-2xl shadow-xl border border-[#2d5d47] flex items-center gap-2 text-xs font-bold animate-in fade-in slide-in-from-top duration-150">
          <CheckCircle2 className="w-4 h-4 text-[#D4E09B] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Frame Preview Switcher for Desktop Viewers */}
      <div className="hidden lg:flex items-center justify-between px-6 py-2 bg-[#F0EEE4] border-b border-[#E8E4D9] text-[11px] font-semibold text-[#636E72]">
        <div className="flex items-center gap-2">
          <span className="font-bold text-[#1B4332]">FasalFlow · Natural Tones Theme</span>
          <span>·</span>
          <span>Role: <strong className="text-[#1B4332] capitalize">{userRole}</strong></span>
          <span>·</span>
          <span>Weather: {weather.city} ({weather.temp}°C, {weather.humidity}%)</span>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-[#636E72]">Preview Layout:</span>
          <div className="flex bg-[#E8E4D9]/80 p-0.5 rounded-lg">
            <button
              type="button"
              onClick={() => setIsPhoneFrame(false)}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs transition-all cursor-pointer ${
                !isPhoneFrame ? 'bg-white text-[#2D3436] shadow-xs font-bold' : 'text-[#636E72]'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>Full Screen</span>
            </button>
            <button
              type="button"
              onClick={() => setIsPhoneFrame(true)}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs transition-all cursor-pointer ${
                isPhoneFrame ? 'bg-white text-[#2D3436] shadow-xs font-bold' : 'text-[#636E72]'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Mobile Device Frame</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Container Wrapper */}
      <div className={`flex-1 flex flex-col ${isPhoneFrame ? 'max-w-md mx-auto my-6 border-8 border-[#2D3436] rounded-[3rem] shadow-2xl overflow-hidden bg-[#FDFBF7] relative min-h-[840px]' : 'w-full'}`}>
        
        {/* Navigation Bar */}
        <Navigation
          activeTab={activeTab}
          setActiveTab={(tab) => {
            setActiveTab(tab);
            setSelectedHarvestForResult(null);
            setIsAddHarvestMode(false);
          }}
          userRole={userRole}
          toggleRole={handleToggleRole}
          onQuickAddHarvest={() => {
            setSelectedHarvestForResult(null);
            setIsAddHarvestMode(true);
          }}
          criticalCount={criticalCount}
          userName={currentProfile.name}
          language={language}
          setLanguage={setLanguage}
        />

        {/* Main Content Area */}
        <main className="flex-1">
          {/* ================================================================= */}
          {/* 1. HERO SCREEN 4: SHELF-LIFE RESULT (When an active harvest is inspected) */}
          {/* ================================================================= */}
          {selectedHarvestForResult ? (
            <ShelfLifeResultScreen
              harvest={selectedHarvestForResult}
              onBack={() => setSelectedHarvestForResult(null)}
              onFindStorage={(h) => {
                setSelectedHarvestForResult(null);
                setMarketplaceInitialTab('storage');
                setActiveTab('market');
              }}
              onFindBuyer={(h) => {
                setSelectedHarvestForResult(null);
                setMarketplaceInitialTab('buyers');
                setActiveTab('market');
              }}
              onSellUrgently={(h) => {
                handleOpenTransaction(BUYER_LISTINGS[0], 'buyer', h);
              }}
            />
          ) : isAddHarvestMode || activeTab === 'harvest' ? (
            /* =============================================================== */
            /* 2. SCREEN 3: ADD HARVEST FORM */
            /* =============================================================== */
            <AddHarvestScreen
              weather={weather}
              onHarvestCalculated={handleHarvestCalculated}
              onCancel={() => {
                setIsAddHarvestMode(false);
                setActiveTab('home');
              }}
            />
          ) : activeTab === 'home' ? (
            /* =============================================================== */
            /* 3. SCREEN 2: FARMER DASHBOARD (or BUYER DASHBOARD) */
            /* =============================================================== */
            userRole === 'farmer' ? (
              <FarmerDashboard
                profile={farmerProfile}
                weather={weather}
                harvests={harvests}
                onSelectHarvest={handleSelectHarvest}
                onNavigateToAddHarvest={() => {
                  setActiveTab('harvest');
                  setIsAddHarvestMode(true);
                }}
                onNavigateToMarketplace={(tab) => {
                  if (tab) setMarketplaceInitialTab(tab);
                  setActiveTab('market');
                }}
                onCityChange={handleCityChange}
              />
            ) : (
              /* BUYER DASHBOARD PERSPECTIVE */
              <div className="max-w-4xl mx-auto px-3 sm:px-6 py-4 pb-24 md:pb-12 space-y-4 font-sans text-[#2D3436]">
                {/* Buyer Header Banner */}
                <div className="bg-[#1B4332] text-white rounded-3xl p-6 sm:p-7 shadow-sm border border-[#2d5d47]">
                  <div className="flex items-center justify-between flex-wrap gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xl">🏬</span>
                        <h1 className="text-xl sm:text-2xl font-bold text-white">
                          Buyer Procurement Hub
                        </h1>
                      </div>
                      <p className="text-xs text-[#D4E09B] mt-1">
                        Welcome, <strong>{buyerProfile.name}</strong> · {buyerProfile.location}
                      </p>
                    </div>

                    <div className="bg-black/20 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-white/10 flex items-center gap-2 text-xs">
                      <span className="w-2 h-2 rounded-full bg-[#D4E09B] animate-pulse" />
                      <span className="font-bold text-white">Live Distress Sourcing Active</span>
                    </div>
                  </div>
                </div>

                {/* Urgent Farmer Distress Lots for Buyer */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between px-1">
                    <div>
                      <h2 className="text-base font-bold text-[#1B4332]">
                        Urgent Distress Produce Broadcasts
                      </h2>
                      <p className="text-xs text-[#636E72]">
                        Purchase high-quality perishable lots at spot rates before shelf-life expires
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {harvests.map((harvest) => (
                      <div
                        key={harvest.id}
                        className="bg-white rounded-2xl p-5 border border-[#E8E4D9] shadow-xs space-y-3 hover:border-[#1B4332]/50 transition-all flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-start gap-3">
                              <div className="w-11 h-11 rounded-xl bg-[#F0EEE4] border border-[#E8E4D9] flex items-center justify-center text-2xl shrink-0">
                                {harvest.cropIcon}
                              </div>
                              <div>
                                <h3 className="font-bold text-sm sm:text-base text-[#2D3436]">
                                  {harvest.cropName}
                                </h3>
                                <p className="text-xs text-[#636E72] font-semibold">
                                  {harvest.quantity.toLocaleString('en-IN')} kg available
                                </p>
                                <p className="text-[11px] text-[#636E72] mt-0.5">
                                  Farmer: Ramesh Kumar · {harvest.location.split(',')[0]}
                                </p>
                              </div>
                            </div>

                            <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                              harvest.riskLevel === 'critical'
                                ? 'bg-red-100 text-red-700 border border-red-200 animate-pulse'
                                : 'bg-orange-100 text-orange-700 border border-orange-200'
                            }`}>
                              {harvest.hoursRemaining}h left
                            </span>
                          </div>

                          <div className="mt-3 p-3 rounded-xl bg-[#F9F7F2] border border-[#E8E4D9] text-xs flex items-center justify-between">
                            <div>
                              <span className="text-[10px] text-[#636E72] block font-semibold">Spot Liquidation Value</span>
                              <span className="font-bold text-[#1B4332] text-sm">
                                ₹{harvest.financialValue.toLocaleString('en-IN')}
                              </span>
                            </div>
                            <span className="text-[11px] font-bold text-[#1B4332] bg-[#D4E09B]/40 px-2 py-0.5 rounded-md">
                              Direct Farm Gate
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleOpenTransaction(BUYER_LISTINGS[0], 'buyer', harvest)}
                          className="w-full py-2.5 px-3 rounded-xl bg-[#1B4332] hover:bg-[#235641] text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all active:scale-98 cursor-pointer shadow-xs"
                        >
                          <Zap className="w-4 h-4 text-[#D4E09B]" />
                          <span>Send Buy Offer & Dispatch Truck</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )
          ) : activeTab === 'market' ? (
            /* =============================================================== */
            /* 4. SCREEN 5: ACTION MARKETPLACE */
            /* =============================================================== */
            <MarketplaceScreen
              initialTab={marketplaceInitialTab}
              userRole={userRole}
              activeHarvests={harvests}
              onOpenTransaction={handleOpenTransaction}
            />
          ) : activeTab === 'profile' ? (
            /* =============================================================== */
            /* 5. SCREEN 7: PROFILE */
            /* =============================================================== */
            <ProfileScreen
              profile={currentProfile}
              onUpdateProfile={(updated) => {
                if (userRole === 'farmer') {
                  setFarmerProfile((prev) => ({ ...prev, ...updated }));
                } else {
                  setBuyerProfile((prev) => ({ ...prev, ...updated }));
                }
                showToast('Profile settings updated');
              }}
              onSwitchRole={handleToggleRole}
              onLogout={() => {
                setIsLoggedIn(false);
                showToast('Logged out');
              }}
            />
          ) : null}
        </main>
      </div>

      {/* ===================================================================== */}
      {/* 6. SCREEN 6: TRANSACTION MODAL / BOTTOM SHEET */}
      {/* ===================================================================== */}
      <TransactionModal
        isOpen={isTransactionOpen}
        onClose={() => setIsTransactionOpen(false)}
        targetItem={transactionTarget}
        targetType={transactionTargetType}
        harvest={transactionHarvest}
        userRole={userRole}
        onConfirmTransaction={handleConfirmTransaction}
      />
    </div>
  );
}
