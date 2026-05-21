export interface Program {
  id: string;
  name: string;
  category: "HIIT" | "Stamina & Cardio" | "Strength" | "Group Training" | "Combat & MMA" | "Mind & Balance";
  description: string;
  intensity: "High" | "Medium" | "Expert" | "All Levels";
  duration: string;
  burnRate: string; // e.g., "500-700 kcal"
  benefits: string[];
  icon: string; // Lucide icon component name
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  author: string;
  date: string;
  excerpt: string;
  content: string[]; // Standard paragraphs
  readTime: string;
  image: string;
  tags: string[];
}

export interface Transformation {
  id: string;
  name: string;
  age: number;
  beforeWeight: string | number;
  afterWeight: string | number;
  duration: string;
  description: string;
  image: string; // High-quality display photo
  programName: string;
  quote: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  source: string; // e.g. "Google Maps Local Guide"
  date: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface GymInfo {
  name: string;
  rating: number;
  reviewsCount: number;
  phoneNumber: string;
  whatsAppPhone: string; // E.164 formatted for api.whatsapp.com
  address: string;
  landmark: string;
  instagram: string;
  established: string;
  mapEmbedUrl: string;
}
