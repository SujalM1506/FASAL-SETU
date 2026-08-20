export type UserRole = 'farmer' | 'buyer';

export type RiskLevel = 'safe' | 'watch' | 'at_risk' | 'critical';

export type StorageType = 'open' | 'room' | 'cold';

export interface CropInfo {
  id: string;
  name: string;
  nameHi: string;
  category: 'vegetable' | 'fruit' | 'grain' | 'perishable';
  icon: string;
  baseShelfLifeHours: number; // optimal conditions
  idealTemp: number; // in °C
  idealHumidity: number; // in %
  avgPricePerKg: number; // in ₹
  decaySensitivity: 'high' | 'very_high' | 'medium';
}

export interface HarvestItem {
  id: string;
  farmerId: string;
  cropId: string;
  cropName: string;
  cropIcon: string;
  quantity: number; // in kg
  quantityUnit: string;
  harvestDate: string; // ISO string
  storageType: StorageType;
  location: string;
  coordinates?: { lat: number; lng: number };
  temp: number;
  humidity: number;
  initialHoursRemaining: number;
  hoursRemaining: number;
  riskLevel: RiskLevel;
  riskReasons: string[];
  recommendedAction: string;
  financialValue: number;
  urgencyStatus?: 'normal' | 'distress_sale' | 'stored' | 'sold';
  createdAt: string;
}

export interface ColdStorageFacility {
  id: string;
  name: string;
  location: string;
  distanceKm: number;
  availableCapacityQuintals: number;
  totalCapacityQuintals: number;
  tempMaintained: number; // in °C
  humidityMaintained: number; // in %
  pricePerQuintalPerMonth: number; // in ₹
  rating: number;
  phone: string;
  address: string;
  verified: boolean;
  powerBackup: boolean;
  insuranceCovered: boolean;
  chambers: { name: string; tempRange: string; available: boolean }[];
}

export interface BuyerListing {
  id: string;
  buyerName: string;
  companyName: string;
  buyerType: 'Mandi Trader' | 'Food Processor' | 'Supermarket Chain' | 'Exporter' | 'Direct Consumer Co-op';
  cropNeeded: string;
  cropIcon: string;
  minQuantityKg: number;
  offeredPricePerKg: number;
  distanceKm: number;
  location: string;
  rating: number;
  paymentTerm: 'Instant UPI' | 'Same Day RTGS' | 'Cash on Pickup';
  verified: boolean;
  phone: string;
  pickupAvailable: boolean;
  urgentRequirement: boolean;
}

export interface TransactionOffer {
  id: string;
  harvestId: string;
  cropName: string;
  cropIcon: string;
  farmerName: string;
  buyerName: string;
  buyerCompany: string;
  quantityKg: number;
  offeredPricePerKg: number;
  totalAmount: number;
  pickupType: 'buyer_pickup' | 'farmer_delivery';
  pickupAddress: string;
  status: 'pending' | 'accepted' | 'rejected' | 'completed';
  createdAt: string;
  confirmedAt?: string;
  receiptNumber?: string;
  lossPreventedValue?: number;
}

export interface WeatherData {
  city: string;
  state: string;
  temp: number;
  humidity: number;
  condition: string;
  forecastWarning?: string;
  highRiskWeather: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  phone: string;
  role: UserRole;
  location: string;
  village: string;
  mandiArea: string;
  avatar: string;
  totalHarvestKg: number;
  lossPreventedRupees: number;
  activeHarvestsCount: number;
  successfulDeals: number;
  language: 'en' | 'hi' | 'mr';
  smsAlerts: boolean;
  whatsappAlerts: boolean;
}
