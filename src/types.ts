export type Eye = 'left' | 'right' | 'both';

export interface ChildProfile {
  id: string;
  name: string;
  age: number;
  weakEye: Eye;
  patchHoursGoal: number;
  dailyMinutesGoal: number;
  createdAt: number;
}

export interface SessionRecord {
  id: string;
  childId: string;
  timestamp: number;
  durationMinutes: number;
  accuracy: number;
  exercisesCompleted: string[];
  eyeTrained: Eye;
}

export interface GameState {
  score: number;
  level: number;
  accuracy: number;
  isGameOver: boolean;
}

export type GameType = 'tracking' | 'shapes' | 'difference' | 'letters' | 'matching' | 'fusion';
