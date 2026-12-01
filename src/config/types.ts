import { gymConfig as rawGymConfig } from "./gymConfig.js";

export interface GymStat {
  id: string;
  label: string;
  value: string;
  detail: string;
  verified: boolean;
}

export interface GymFacility {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string | null;
  featured: boolean;
  confirmed: boolean;
}

export interface GymProgram {
  id: string;
  name: string;
  level: string;
  format: string;
  shortDescription: string;
  details: string;
  highlights: string[];
  image: string;
  imagePosition?: string;
}

export interface GymTrainer {
  id: string;
  isPlaceholder: boolean;
  name: string;
  designation: string;
  specialization: string;
  experience: string;
  certifications: string;
  bio: string;
  photo: string | null;
  initials: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  duration: string;
  price: string;
  numericHint: string;
  billingNote: string;
  recommended: boolean;
  bestFor: string;
  features: string[];
  benefits: string[];
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
  span: string;
  focalClass: string;
  filterClass: string;
  sourceType: "stock-demo" | "verified-gym";
}

export interface WhyChooseUsItem {
  index: string;
  title: string;
  description: string;
  icon: string;
}

export interface SuccessStory {
  id: string;
  isPlaceholder: boolean;
  memberName: string;
  programTag: string;
  achievement: string;
  testimonial: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface OpeningHour {
  days: string;
  hours: string;
}

export interface GoogleReviewItem {
  authorName: string;
  authorPhotoUri: string | null;
  authorUri: string | null;
  rating: number;
  text: string;
  relativePublishTimeDescription: string;
}

export interface GoogleReviewsPayload {
  status: "live" | "unconfigured" | "error";
  placeName?: string;
  rating?: number | null;
  userRatingCount?: number | null;
  googleMapsUri?: string;
  reviews: GoogleReviewItem[];
  message?: string;
}

export type GymConfig = typeof rawGymConfig;

export const gymConfig: GymConfig = rawGymConfig;
