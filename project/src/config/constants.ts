export const API_CONFIG = {
  // Replace these with your actual API endpoints
  SYMPTOM_CHECKER_API: import.meta.env.VITE_SYMPTOM_CHECKER_API,
  GOOGLE_MAPS_API_KEY: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
  OPENAI_API_KEY: import.meta.env.VITE_OPENAI_API_KEY,
  GEMINI_API_KEY: import.meta.env.VITE_GEMINI_API_KEY,
};

export const REMINDER_TYPES = {
  MEDICATION: 'medication',
  APPOINTMENT: 'appointment',
  CHECKUP: 'checkup',
} as const;

export const HEALTH_TIP_CATEGORIES = [
  'General Wellness',
  'Nutrition',
  'Exercise',
  'Mental Health',
  'Sleep',
  'Preventive Care',
] as const;