export interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
  attachment?: string;
}

export interface Symptom {
  id: string;
  name: string;
  severity: 'mild' | 'moderate' | 'severe';
  duration: string;
  description: string;
}

export interface Analysis {
  condition: string;
  confidence: number;
  recommendations: string[];
  seekMedicalAttention: boolean;
}

export interface Medication {
  name: string;
  type: 'otc' | 'prescription';
  usage: string;
  sideEffects: string[];
  warnings: string[];
}

export interface HealthTip {
  id: string;
  title: string;
  content: string;
  category: string;
  imageUrl?: string;
  publishedAt: Date;
}

export interface Reminder {
  id: string;
  userId: string;
  title: string;
  description?: string;
  datetime: Date;
  type: 'medication' | 'appointment' | 'checkup';
  status: 'pending' | 'completed' | 'missed';
}

export interface SavedChat {
  id: string;
  messages: Message[];
  timestamp: Date;
}

export interface PharmacyLocation {
  id: string;
  name: string;
  address: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  phone?: string;
  openNow?: boolean;
  distance?: number;
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  dateOfBirth?: string;
  gender?: string;
  allergies?: string[];
  medications?: string[];
  conditions?: string[];
  emergencyContact?: {
    name: string;
    relationship: string;
    phone: string;
  };
  createdAt: Date;
  updatedAt: Date;
  theme: 'light' | 'dark';
  savedChats: SavedChat[];
}