export interface InventoryItem {
  id: string;
  name: string;
  volume: number; // in cubic feet
  quantity: number;
  price: number;
}

export interface RoomData {
  name: string;
  items: InventoryItem[];
}

export interface MarketAnalysis {
    low: number;
    average: number;
    high: number;
}

export type PackingServiceLevel = 'none' | 'partial' | 'full';
export type PianoType = 'none' | 'upright' | 'babyGrand' | 'grand';

export interface JobDetails {
  movers: number;
  mileage: number;
  pickupAddress: string;
  destinationAddress: string;
  flightsOfStairs: number;
  pianoType: PianoType;
  hasSafe: boolean;
  hasJacuzzi: boolean;
  crewBoost: boolean;
  packingService: PackingServiceLevel;
  notes: string;
}

export interface ProfileData {
  companyName: string;
  quoterName: string;
  companyLogo: string; // base64 data URI
  phoneNumber: string;
  email: string;
  enableMinimumCharge: boolean;
}

export interface SavedQuote {
  id: string;
  savedAt: string;
  totalQuote: number;
  pdfQuote?: number;
  totalVolume: number;
  jobDetails: JobDetails;
  inventory: RoomData[];
}