import type { AppState, BusinessProfile, FormField, Submission } from './types';

const KEY = 'talabik:state:v1';

const empty: AppState = {
  onboarded: false,
  profile: null,
  fields: [],
  submissions: [],
};

export function loadState(): AppState {
  if (typeof window === 'undefined') return empty;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      onboarded: parsed.onboarded ?? false,
      profile: parsed.profile ?? null,
      fields: parsed.fields ?? [],
      submissions: parsed.submissions ?? [],
    };
  } catch {
    return empty;
  }
}

export function saveState(state: AppState): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // ignore quota errors
  }
}

export function patchState(patch: Partial<AppState>): AppState {
  const current = loadState();
  const next = { ...current, ...patch };
  saveState(next);
  return next;
}

export function setProfile(profile: BusinessProfile): AppState {
  return patchState({ profile });
}

export function setFields(fields: FormField[]): AppState {
  return patchState({ fields });
}

export function setOnboarded(onboarded: boolean): AppState {
  return patchState({ onboarded });
}

export function addSubmission(submission: Submission): AppState {
  const current = loadState();
  const submissions = [submission, ...current.submissions];
  return patchState({ submissions });
}

export function updateSubmission(id: string, patch: Partial<Submission>): AppState {
  const current = loadState();
  const submissions = current.submissions.map((s) =>
    s.id === id ? { ...s, ...patch } : s,
  );
  return patchState({ submissions });
}

export function deleteSubmission(id: string): AppState {
  const current = loadState();
  const submissions = current.submissions.filter((s) => s.id !== id);
  return patchState({ submissions });
}

export function resetAll(): AppState {
  saveState(empty);
  return empty;
}
