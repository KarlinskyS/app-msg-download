import { create } from 'zustand';
import type { SessionStatus } from './types';

interface SessionState {
  status: SessionStatus;
  setStatus: (status: SessionStatus) => void;
  resetStatus: () => void;
}

const DEFAULT_SESSION_STATUS: SessionStatus = 'unknown';

export const useSessionStore = create<SessionState>((set) => ({
  status: DEFAULT_SESSION_STATUS,
  setStatus: (status) => set({ status }),
  resetStatus: () => set({ status: DEFAULT_SESSION_STATUS }),
}));
