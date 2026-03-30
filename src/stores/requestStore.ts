import { create } from 'zustand';

export interface VolunteerRequest {
  id: string;
  orphanageName: string;
  title: string;
  requiredSkills: string[];
  scheduledAt: string;
  maxVolunteers: number;
  expiresAt: string;
  status: 'open' | 'closed' | 'expired';
  distance?: number;
}

interface RequestState {
  requests: VolunteerRequest[];
  isLoading: boolean;
  setRequests: (requests: VolunteerRequest[]) => void;
  setLoading: (loading: boolean) => void;
}

export const useRequestStore = create<RequestState>((set) => ({
  requests: [],
  isLoading: false,
  setRequests: (requests) => set({ requests }),
  setLoading: (isLoading) => set({ isLoading }),
}));
