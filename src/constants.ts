import { Eye } from './types';

export const COLORS = {
  primary: '#FF6B6B', // Soft Red
  secondary: '#4ECDC4', // Teal
  accent: '#FFE66D', // Yellow
  background: '#F7FFF7', // Mint White
  text: '#2F2F2F',
  leftEye: '#FF9F43',
  rightEye: '#00D2D3',
};

export const DEFAULT_PROFILE = {
  name: '',
  age: 6,
  weakEye: 'left' as Eye,
  patchHoursGoal: 2,
  dailyMinutesGoal: 20,
};

export const MEDICAL_DISCLAIMER = `
# Medical Disclaimer

VisionBoost Kids is designed as a supportive tool for Amblyopia therapy and is NOT a replacement for professional medical advice, diagnosis, or treatment.

**Important Safety Instructions:**
1. Always follow your ophthalmologist's specific instructions regarding patching and exercises.
2. If your child experiences eye strain, headaches, or dizziness, STOP the session immediately.
3. Ensure proper lighting and posture during use.
4. This app is intended to be used under parental supervision.

By using this app, you acknowledge that you have consulted with an eye care professional.
`;
