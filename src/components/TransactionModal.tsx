import React, { useState } from 'react';
import {
  BuyerListing,
  ColdStorageFacility,
  HarvestItem,
  TransactionOffer,
  UserRole,
} from '../types';
import {
  X,
  ShieldCheck,
  CheckCircle2,
  Truck,
  ArrowRight,
  Sparkles,
  Zap,
  Phone,
  QrCode,
  Calendar,
  AlertCircle,
  Coins,
  Warehouse,
  Store,
} from 'lucide-react';

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetItem: BuyerListing | ColdStorageFacility | null;
  targetType: 'buyer' | 'storage';
  harvest: HarvestItem | null;
  userRole: UserRole;
  onConfirmTransaction: (offer: TransactionOffer) => void;
}

export const TransactionModal: React.FC<TransactionModalProps> = ({
  isOpen,
  onClose,
  targetItem,
  targetType,
  harvest,
  userRole,
  onConfirmTransaction,
}) => {
  if (!isOpen || !targetItem) return null;

  const isBuyer = targetType === 'buyer';
  const buyer = isBuyer ? (targetItem as BuyerListing) : null;
  const storage = !isBuyer ? (targetItem as ColdStorageFacility) : null;

  // Defaults
  const defaultQuantity = harvest ? harvest.quantity : 500;
  const defaultPrice = buyer ? buyer.offeredPricePerKg : 25;
  const defaultCropName = harvest ? harvest.cropName : (buyer ? buyer.cropNeeded : 'Perishable Produce');
  const defaultCropIcon = harvest ? harvest.cropIcon : (buyer ? buyer.cropIcon : '📦');

  const [quantityKg, setQuantityKg] = useState<number>(defaultQuantity);
  const [offerPricePerKg, setOfferPricePerKg] = useState<number>(defaultPrice);
  const [pickupType, setPickupType] = useState<'buyer_pickup' | 'farmer_drop'>('buyer_pickup');
  const [pickupAddress, setPickupAddress] = useState<string>(
    harvest ? harvest.location : 'Plot 4, Near Nashik APMC Mandi, Maharashtra'
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedOffer, setConfirmedOffer] = useState<TransactionOffer | null>(null);

  // Financial totals
  const totalAmount = isBuyer
    ? Math.round(quantityKg * offerPricePerKg)
    : Math.round((quantityKg / 100) * (storage?.pricePerQuintalPerMonth || 180));

  const lossPrevented = harvest ? harvest.financialValue : totalAmount;

  const handleConfirm = () => {
    setIsSubmitting(true);
    const receiptNum = `FF-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOffer: TransactionOffer = {
      id: `tx_${Date.now()}`,
      harvestId: harvest?.id || 'harv_gen',
      cropName: defaultCropName,
      cropIcon: defaultCropIcon,
      farmerName: 'Ramesh Kumar',
      buyerName: buyer?.buyerName || storage?.name || 'Authorized Mandi Hub',
      buyerCompany: buyer?.companyName || storage?.name || 'Cold Chain Logistics',
      quantityKg,
      offeredPricePerKg: offerPricePerKg,
      totalAmount,
      pickupType,
      pickupAddress,
      status: 'completed',
      createdAt: new Date().toISOString(),
      confirmedAt: new Date().toISOString(),
      receiptNumber: receiptNum,
      lossPreventedValue: lossPrevented,
    };

    setTimeout(() => {
      setIsSubmitting(false);
      setConfirmedOffer(newOffer);
      onConfirmTransaction(newOffer);
    }, 600);
  };

  const handleCloseAll = () => {
    setConfirmedOffer(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-xs font-sans text-[#2D3436]">
      {/* Backdrop click */}
      <div className="absolute inset-0" onClick={handleCloseAll} />

      {/* Modal Container */}
      <div
        id="transaction-modal-sheet"
        className="relative z-10 w-full max-w-lg bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl border border-[#E8E4D9] overflow-hidden max-h-[92vh] flex flex-col animate-in slide-in-from-bottom duration-200"
      >
        {/* Modal Top Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#1B4332] text-white border-b border-[#2d5d47]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#D4E09B] text-[#1B4332] flex items-center justify-center font-bold text-sm">
              {isBuyer ? '🛒' : '🏬'}
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base text-white">
                {confirmedOffer
                  ? 'Deal Confirmed!'
                  : isBuyer
                  ? 'Urgent Mandi Liquidation'
                  : 'Reserve Cold Storage'}
              </h3>
              <p className="text-[10px] text-white/70">
                {isBuyer ? `Direct Sale to ${buyer?.buyerName}` : `Space Booking at ${storage?.name}`}
              </p>
            </div>
          </div>

          <button
            type="button"
            id="btn-close-modal"
            onClick={handleCloseAll}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* =================================================================== */}
        {/* SUCCESS CONFIRMATION VIEW */}
        {/* =================================================================== */}
        {confirmedOffer ? (
          <div className="p-6 overflow-y-auto space-y-4">
            <div className="text-center py-4 bg-[#F9F7F2] rounded-2xl border border-[#E8E4D9]">
              <div className="w-16 h-16 rounded-full bg-[#1B4332] text-white flex items-center justify-center text-3xl mx-auto mb-3 shadow-md">
                ✓
              </div>
              <h4 className="text-xl font-extrabold text-[#1B4332]">Sale Confirmed & Dispatched!</h4>
              <p className="text-xs text-[#636E72] mt-1 font-medium">
                APMC Settlement Escrow Initiated · Token <strong>#{confirmedOffer.receiptNumber}</strong>
              </p>
            </div>

            {/* Receipt Summary Card */}
            <div className="bg-white rounded-2xl p-4 border border-[#E8E4D9] space-y-3">
              <div className="flex justify-between text-xs pb-2 border-b border-[#E8E4D9]">
                <span className="text-[#636E72]">Commodity & Quantity:</span>
                <span className="font-bold text-[#2D3436]">
                  {confirmedOffer.cropIcon} {confirmedOffer.cropName} · {confirmedOffer.quantityKg} kg
                </span>
              </div>
              <div className="flex justify-between text-xs pb-2 border-b border-[#E8E4D9]">
                <span className="text-[#636E72]">Gross Settlement Value:</span>
                <span className="font-extrabold text-base text-[#1B4332]">
                  ₹{confirmedOffer.totalAmount.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between text-xs pb-2 border-b border-[#E8E4D9]">
                <span className="text-[#636E72]">Logistics Dispatch:</span>
                <span className="font-bold text-[#2D3436]">
                  {pickupType === 'buyer_pickup' ? 'Buyer Truck Dispatched (ETA 2.5h)' : 'Farmer Self Drop-off'}
                </span>
              </div>
              <div className="flex justify-between text-xs pt-1 bg-[#F9F7F2] p-2 rounded-xl">
                <span className="text-[#1B4332] font-bold">₹ Loss Prevented:</span>
                <span className="font-extrabold text-[#1B4332]">
                  ₹{confirmedOffer.lossPreventedValue?.toLocaleString('en-IN')} Saved
                </span>
              </div>
            </div>

            {/* QR Code & SMS Notice */}
            <div className="flex items-center gap-3 p-3 bg-[#F0EEE4] rounded-2xl border border-[#E8E4D9] text-xs">
              <QrCode className="w-10 h-10 text-[#1B4332] shrink-0" />
              <div>
                <p className="font-bold text-[#1B4332]">Digital Gate Pass Ready</p>
                <p className="text-[11px] text-[#636E72]">
                  SMS Flash & WhatsApp confirmation sent with APMC entry barcode.
                </p>
              </div>
            </div>

            <button
              type="button"
              id="btn-done-transaction"
              onClick={handleCloseAll}
              className="w-full py-3.5 rounded-xl bg-[#1B4332] hover:bg-[#235641] text-white font-bold text-sm shadow-xs cursor-pointer"
            >
              Done · Return to Dashboard
            </button>
          </div>
        ) : (
          /* =================================================================== */
          /* TRANSACTION INPUT FORM */
          /* =================================================================== */
          <div className="p-6 overflow-y-auto space-y-4 flex-1">
            {/* Target Summary Box */}
            <div className="bg-[#F9F7F2] rounded-2xl p-4 border border-[#E8E4D9] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#E8E4D9] flex items-center justify-center text-xl">
                  {defaultCropIcon}
                </div>
                <div>
                  <p className="text-xs font-bold text-[#2D3436]">
                    {isBuyer ? buyer?.companyName : storage?.name}
                  </p>
                  <p className="text-[11px] text-[#636E72]">
                    {isBuyer ? `Demanding ${buyer?.cropNeeded}` : `Refrigerated Capacity`} · {targetItem.distanceKm} km
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[10px] text-[#636E72] block font-semibold">
                  {isBuyer ? 'Spot Rate' : 'Monthly Rate'}
                </span>
                <span className="text-sm font-bold text-[#1B4332]">
                  {isBuyer ? `₹${buyer?.offeredPricePerKg}/kg` : `₹${storage?.pricePerQuintalPerMonth}/Q`}
                </span>
              </div>
            </div>

            {/* Quantity Slider / Input */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <label className="font-bold text-[#636E72] uppercase tracking-wider">
                  Quantity to Liquidate (kg)
                </label>
                <span className="font-bold text-[#1B4332] text-sm">{quantityKg} kg</span>
              </div>
              <input
                type="range"
                min="100"
                max={Math.max(2000, quantityKg * 1.5)}
                step="50"
                value={quantityKg}
                onChange={(e) => setQuantityKg(Number(e.target.value))}
                className="w-full accent-[#1B4332] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-[#636E72]">
                <span>100 kg</span>
                <span>{(quantityKg / 100).toFixed(1)} Quintals</span>
                <span>{Math.max(2000, quantityKg * 1.5)} kg</span>
              </div>
            </div>

            {/* Price Counter (for Buyers) */}
            {isBuyer && (
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-bold text-[#636E72] uppercase tracking-wider">
                    Offer Price (₹/kg)
                  </label>
                  <span className="text-[11px] text-[#636E72]">APMC Avg: ₹{buyer?.offeredPricePerKg}/kg</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setOfferPricePerKg((p) => Math.max(5, p - 1))}
                    className="w-10 h-10 rounded-xl bg-[#F0EEE4] text-[#2D3436] font-bold text-lg hover:bg-[#E8E4D9] cursor-pointer"
                  >
                    -
                  </button>
                  <div className="flex-1 text-center py-2 px-3 bg-[#F9F7F2] border border-[#E8E4D9] rounded-xl font-extrabold text-base text-[#1B4332]">
                    ₹{offerPricePerKg} / kg
                  </div>
                  <button
                    type="button"
                    onClick={() => setOfferPricePerKg((p) => p + 1)}
                    className="w-10 h-10 rounded-xl bg-[#F0EEE4] text-[#2D3436] font-bold text-lg hover:bg-[#E8E4D9] cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            {/* Logistics Option */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#636E72] uppercase tracking-wider block">
                Transport & Pickup Logistics
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  id="pickup-buyer"
                  onClick={() => setPickupType('buyer_pickup')}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    pickupType === 'buyer_pickup'
                      ? 'border-[#1B4332] bg-[#F9F7F2] ring-1 ring-[#1B4332]'
                      : 'border-[#E8E4D9] bg-white text-[#636E72]'
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-bold text-xs text-[#2D3436] mb-0.5">
                    <Truck className="w-3.5 h-3.5 text-[#1B4332]" />
                    <span>Buyer Truck Pickup</span>
                  </div>
                  <p className="text-[10px] text-[#636E72]">Direct farm gate collection within 3 hours.</p>
                </button>

                <button
                  type="button"
                  id="pickup-farmer"
                  onClick={() => setPickupType('farmer_drop')}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    pickupType === 'farmer_drop'
                      ? 'border-[#1B4332] bg-[#F9F7F2] ring-1 ring-[#1B4332]'
                      : 'border-[#E8E4D9] bg-white text-[#636E72]'
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-bold text-xs text-[#2D3436] mb-0.5">
                    <Warehouse className="w-3.5 h-3.5 text-[#1B4332]" />
                    <span>Farmer Self Drop</span>
                  </div>
                  <p className="text-[10px] text-[#636E72]">Deliver lot to Mandi yard or storage.</p>
                </button>
              </div>
            </div>

            {/* Total Estimated Payout Card */}
            <div className="bg-[#1B4332] text-white p-4 rounded-2xl shadow-xs space-y-2">
              <div className="flex justify-between items-center text-xs text-white/80">
                <span>{isBuyer ? 'Total Deal Payout' : 'Estimated Storage Fee'}:</span>
                <span className="text-[11px] text-[#D4E09B] font-bold">Instant UPI / RTGS</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-2xl sm:text-3xl font-extrabold text-white">
                  ₹{totalAmount.toLocaleString('en-IN')}
                </span>
                <span className="text-xs font-semibold text-[#D4E09B]">
                  🛡️ 100% Crop Value Secured
                </span>
              </div>
            </div>

            {/* Confirm CTA */}
            <div className="pt-2">
              <button
                type="button"
                id="btn-confirm-deal"
                onClick={handleConfirm}
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl bg-[#1B4332] hover:bg-[#235641] active:scale-[0.99] text-white font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                {isSubmitting ? (
                  <span>Securing Deal on Mandi Escrow...</span>
                ) : (
                  <>
                    <Zap className="w-4 h-4 text-[#D4E09B]" />
                    <span>Confirm & Generate Digital Gate Pass</span>
                    <ArrowRight className="w-4 h-4 text-[#D4E09B]" />
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
