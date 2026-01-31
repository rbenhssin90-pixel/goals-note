
export type GoalType = 'daily' | 'monthly';

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  day: string; // e.g., 'Monday'
  createdAt: number;
}

export interface Goal {
  id: string;
  title: string;
  type: GoalType;
  completed: boolean;
  createdAt: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface WeeklyAnalysis {
  report: string;
  percentage: number;
  suggestions: string[];
}
