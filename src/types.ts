/**
 * Types and interfaces for Krishna Dental Patna application.
 */

export interface DentalService {
  id: string;
  name: string;
  hindiName?: string;
  description: string;
  category: 'general' | 'cosmetic' | 'orthodontics' | 'pediatric' | 'surgical';
  benefits: string[];
  duration: string;
  priceEstimate: string;
  iconName: string;
  popular?: boolean;
}

export interface CustomerReview {
  id: string;
  author: string;
  role?: string; // e.g. "Local Guide"
  rating: number;
  timeAgo: string;
  text: string;
  tags: string[];
  response?: string;
}

export interface Appointment {
  id: string;
  token: string; // Patient reservation slip code
  patientName: string;
  patientPhone: string;
  patientEmail: string;
  serviceId: string;
  date: string;
  timeSlot: string;
  notes?: string;
  status: 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}

export interface ClinicMeta {
  name: string;
  hindiName: string;
  tagline: string;
  ratingCount: number;
  averageRating: number;
  phone: string;
  address: string;
  directionsNear: string;
  plusCode: string;
  hours: {
    status: string;
    weekly: { day: string; hours: string; closed?: boolean }[];
  };
}
