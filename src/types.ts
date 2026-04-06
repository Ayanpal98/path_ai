export type UserLevel = 'Beginner' | 'Intermediate' | 'Advanced';
export type Timeline = '3 months' | '6 months' | '1 year';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  goal: string;
  level: UserLevel;
  skills: string[];
  education: string;
  dailyAvailability: string;
  timeline: Timeline;
  constraints: string;
  plan: 'Basic' | 'Pro' | 'Premium';
  onboardingCompleted: boolean;
}

export interface RoadmapPhase {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed';
  progress: number;
  skills: string[];
  tasks: RoadmapTask[];
}

export interface RoadmapTask {
  id: string;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  timeEstimate: string;
  outcome: string;
  completed: boolean;
}

export interface Roadmap {
  userId: string;
  phases: RoadmapPhase[];
  currentPhaseId: string;
  currentTaskId: string;
}

export interface ConsultationSession {
  id: string;
  userId: string;
  expertId: string;
  date: string;
  time: string;
  duration: number;
  status: 'booked' | 'completed' | 'cancelled';
  notes?: string;
}
