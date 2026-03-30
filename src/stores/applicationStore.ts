import { create } from 'zustand';

export type ApplicationStatus = 'pending' | 'approved' | 'rejected';

export interface Application {
  id: string;
  requestId: string;
  requestTitle: string;
  orphanageName: string;
  scheduledAt: string;
  status: ApplicationStatus;
  completed: boolean;
}

interface ApplicationState {
  applications: Application[];
  appliedRequestIds: Set<string>;
  setApplications: (applications: Application[]) => void;
  addApplied: (requestId: string) => void;
}

export const useApplicationStore = create<ApplicationState>((set) => ({
  applications: [],
  appliedRequestIds: new Set(),
  setApplications: (applications) =>
    set({
      applications,
      appliedRequestIds: new Set(applications.map((a) => a.requestId)),
    }),
  addApplied: (requestId) =>
    set((state) => ({
      appliedRequestIds: new Set([...state.appliedRequestIds, requestId]),
    })),
}));
