import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type {
  AppState,
  BusinessProfile,
  FormField,
  Submission,
  SubmissionStatus,
} from './types';
import * as storage from './storage';

interface AppContextValue extends AppState {
  setProfile: (profile: BusinessProfile) => void;
  setFields: (fields: FormField[]) => void;
  completeOnboarding: () => void;
  addSubmission: (submission: Submission) => void;
  updateStatus: (id: string, status: SubmissionStatus) => void;
  deleteSubmission: (id: string) => void;
  resetAll: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(() => storage.loadState());

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === null || e.key.startsWith('talabik:')) {
        setState(storage.loadState());
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const setProfile = useCallback((profile: BusinessProfile) => {
    setState(storage.setProfile(profile));
  }, []);

  const setFields = useCallback((fields: FormField[]) => {
    setState(storage.setFields(fields));
  }, []);

  const completeOnboarding = useCallback(() => {
    setState(storage.setOnboarded(true));
  }, []);

  const addSubmission = useCallback((submission: Submission) => {
    setState(storage.addSubmission(submission));
  }, []);

  const updateStatus = useCallback((id: string, status: SubmissionStatus) => {
    setState(storage.updateSubmission(id, { status }));
  }, []);

  const deleteSubmission = useCallback((id: string) => {
    setState(storage.deleteSubmission(id));
  }, []);

  const resetAll = useCallback(() => {
    setState(storage.resetAll());
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      ...state,
      setProfile,
      setFields,
      completeOnboarding,
      addSubmission,
      updateStatus,
      deleteSubmission,
      resetAll,
    }),
    [
      state,
      setProfile,
      setFields,
      completeOnboarding,
      addSubmission,
      updateStatus,
      deleteSubmission,
      resetAll,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
