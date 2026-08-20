import { CropInfo, RiskLevel, StorageType } from '../types';

export const CROPS: CropInfo[] = [
  {
    id: 'tomatoes',
    name: 'Tomatoes',
    nameHi: 'टमाटर',
    category: 'perishable',
    icon: '🍅',
    baseShelfLifeHours: 120, // 5 days at 12°C
    idealTemp: 13,
    idealHumidity: 85,
    avgPricePerKg: 32,
    decaySensitivity: 'very_high',
  },
  {
    id: 'onions',
    name: 'Onions (Nashik Red)',
    nameHi: 'लाल प्याज',
    category: 'vegetable',
    icon: '🧅',
    baseShelfLifeHours: 720, // 30 days
    idealTemp: 22,
    idealHumidity: 65,
    avgPricePerKg: 24,
    decaySensitivity: 'medium',
  },
  {
    id: 'potatoes',
    name: 'Potatoes (Jyoti)',
    nameHi: 'आलू',
    category: 'vegetable',
    icon: '🥔',
    baseShelfLifeHours: 960, // 40 days
    idealTemp: 10,
    idealHumidity: 85,
    avgPricePerKg: 18,
    decaySensitivity: 'medium',
  },
  {
    id: 'grapes',
    name: 'Grapes (Thompson)',
    nameHi: 'अंगूर',
    category: 'fruit',
    icon: '🍇',
    baseShelfLifeHours: 72, // 3 days at ambient
    idealTemp: 2,
    idealHumidity: 90,
    avgPricePerKg: 85,
    decaySensitivity: 'very_high',
  },
  {
    id: 'green_chillies',
    name: 'Green Chillies (G4)',
    nameHi: 'हरी मिर्च',
    category: 'vegetable',
    icon: '🌶️',
    baseShelfLifeHours: 96, // 4 days
    idealTemp: 8,
    idealHumidity: 90,
    avgPricePerKg: 45,
    decaySensitivity: 'high',
  },
  {
    id: 'cauliflower',
    name: 'Cauliflower',
    nameHi: 'फूलगोभी',
    category: 'vegetable',
    icon: '🥦',
    baseShelfLifeHours: 72,
    idealTemp: 4,
    idealHumidity: 95,
    avgPricePerKg: 26,
    decaySensitivity: 'very_high',
  },
  {
    id: 'mangoes',
    name: 'Mangoes (Kesar/Alphonso)',
    nameHi: 'आम',
    category: 'fruit',
    icon: '🥭',
    baseShelfLifeHours: 144, // 6 days
    idealTemp: 12,
    idealHumidity: 85,
    avgPricePerKg: 110,
    decaySensitivity: 'high',
  },
  {
    id: 'spinach',
    name: 'Palak / Leafy Greens',
    nameHi: 'पालक',
    category: 'perishable',
    icon: '🥬',
    baseShelfLifeHours: 36, // 1.5 days
    idealTemp: 4,
    idealHumidity: 95,
    avgPricePerKg: 20,
    decaySensitivity: 'very_high',
  },
];

export interface ShelfLifeAnalysis {
  hoursRemaining: number;
  initialHours: number;
  riskLevel: RiskLevel;
  riskReasons: string[];
  recommendedAction: string;
  financialValue: number;
  urgencyTitle: string;
  lossIfIgnored: number;
}

export function calculateShelfLife(
  cropId: string,
  quantityKg: number,
  harvestDateStr: string,
  storageType: StorageType,
  currentTemp: number,
  currentHumidity: number
): ShelfLifeAnalysis {
  const crop = CROPS.find((c) => c.id === cropId) || CROPS[0];
  const harvestTime = new Date(harvestDateStr).getTime();
  const now = new Date().getTime();
  const elapsedHours = Math.max(0, Math.floor((now - harvestTime) / (1000 * 60 * 60)));

  // Base multiplier from storage type
  let storageMultiplier = 1.0;
  if (storageType === 'open') {
    storageMultiplier = 0.35; // drastic cut due to sun & ambient heat
  } else if (storageType === 'room') {
    storageMultiplier = 0.65; // indoor shade but uncooled
  } else if (storageType === 'cold') {
    storageMultiplier = 2.8; // cold storage extends significantly
  }

  // Temperature acceleration penalty (Arrhenius-type simplified decay)
  const tempDiff = Math.max(0, currentTemp - crop.idealTemp);
  let tempPenaltyFactor = 1.0;
  if (tempDiff > 15) {
    tempPenaltyFactor = 0.45;
  } else if (tempDiff > 8) {
    tempPenaltyFactor = 0.65;
  } else if (tempDiff > 3) {
    tempPenaltyFactor = 0.85;
  }

  // Humidity penalty
  const humidityDiff = Math.abs(currentHumidity - crop.idealHumidity);
  let humidityFactor = 1.0;
  if (humidityDiff > 25) {
    humidityFactor = 0.7;
  } else if (humidityDiff > 10) {
    humidityFactor = 0.88;
  }

  const effectiveTotalHours = Math.round(
    crop.baseShelfLifeHours * storageMultiplier * tempPenaltyFactor * humidityFactor
  );

  const hoursRemaining = Math.max(0, effectiveTotalHours - elapsedHours);

  // Risk Classification
  let riskLevel: RiskLevel = 'safe';
  let urgencyTitle = 'Produce is Safe';

  if (hoursRemaining <= 18) {
    riskLevel = 'critical';
    urgencyTitle = '🔴 CRITICAL - Immediate Action Required';
  } else if (hoursRemaining <= 36) {
    riskLevel = 'at_risk';
    urgencyTitle = '🟠 AT RISK - Move Within 24-36 Hours';
  } else if (hoursRemaining <= 72) {
    riskLevel = 'watch';
    urgencyTitle = '🟡 WATCH - Monitor Storage Closely';
  } else {
    riskLevel = 'safe';
    urgencyTitle = '🟢 SAFE - Good Shelf Stability';
  }

  // Explainable reasons for risk
  const riskReasons: string[] = [];
  if (currentTemp >= 30) {
    riskReasons.push(`High ambient temperature (${currentTemp}°C vs ${crop.idealTemp}°C ideal) accelerates respiration`);
  } else if (tempDiff > 6) {
    riskReasons.push(`Warm temperature (${currentTemp}°C) promotes moisture evaporation`);
  }

  if (currentHumidity > 75 && storageType !== 'cold') {
    riskReasons.push(`High humidity (${currentHumidity}%) with warm air induces fungal & bacterial rot`);
  } else if (currentHumidity < 50) {
    riskReasons.push(`Low humidity (${currentHumidity}%) causes crop shriveling and weight loss`);
  }

  if (storageType === 'open') {
    riskReasons.push(`Open-field/shed storage has zero temperature barrier or pest protection`);
  } else if (storageType === 'room') {
    riskReasons.push(`Ambient room lacks active humidity regulation`);
  }

  if (elapsedHours > 24) {
    riskReasons.push(`${elapsedHours} hours already passed since harvest plucking`);
  }

  if (crop.decaySensitivity === 'very_high') {
    riskReasons.push(`High ethylene sensitivity & thin skin rate: fast post-harvest breakdown`);
  }

  if (riskReasons.length === 0) {
    riskReasons.push(`Optimal storage temperature and humidity maintained.`);
    riskReasons.push(`Adequate ventilation preventing condensation.`);
  }

  // Recommendations
  let recommendedAction = '';
  if (riskLevel === 'critical') {
    recommendedAction = `Liquidate via urgent distress sale to nearby Mandi buyers, or shift to emergency Cold Storage within 6 hours.`;
  } else if (riskLevel === 'at_risk') {
    recommendedAction = `Book a cold storage slot immediately or list on FasalFlow marketplace with same-day dispatch.`;
  } else if (riskLevel === 'watch') {
    recommendedAction = `Ensure covered shaded ventilation. Connect with buyers looking for delivery within 3 days.`;
  } else {
    recommendedAction = `Crop is in prime condition. Plan your regular market release to maximize profit margin.`;
  }

  const financialValue = Math.round(quantityKg * crop.avgPricePerKg);
  const lossIfIgnored = riskLevel === 'critical' ? financialValue : Math.round(financialValue * 0.6);

  return {
    hoursRemaining,
    initialHours: effectiveTotalHours,
    riskLevel,
    riskReasons,
    recommendedAction,
    financialValue,
    urgencyTitle,
    lossIfIgnored,
  };
}
