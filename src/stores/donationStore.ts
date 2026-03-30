import { create } from 'zustand';

export type DonationStatus = 'pending' | 'approved' | 'rejected';
export type DonationUnit = 'kg' | 'items' | 'litres';
export type DonationMethod = 'delivery' | 'pickup';

export interface Donation {
  id: string;
  foodType: string;
  quantity: number;
  unit: DonationUnit;
  preferredDate: string;
  method: DonationMethod;
  orphanageName: string;
  status: DonationStatus;
}

interface DonationState {
  donations: Donation[];
  setDonations: (donations: Donation[]) => void;
}

export const useDonationStore = create<DonationState>((set) => ({
  donations: [],
  setDonations: (donations) => set({ donations }),
}));
