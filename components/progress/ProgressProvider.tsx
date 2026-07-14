"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

const STORAGE_KEY = "izzy-academy-progress-v1";

interface ProgressContextValue {
  /** Slugs of completed lessons */
  completed: string[];
  /** True once localStorage has been read (avoids hydration flicker) */
  ready: boolean;
  isComplete: (slug: string) => boolean;
  toggle: (slug: string) => void;
  reset: () => void;
}

const ProgressContext = createContext<ProgressContextValue>({
  completed: [],
  ready: false,
  isComplete: () => false,
  toggle: () => {},
  reset: () => {},
});

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [completed, setCompleted] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setCompleted(parsed.filter((s) => typeof s === "string"));
      }
    } catch {
      // corrupted storage — start fresh
    }
    setReady(true);
  }, []);

  const persist = useCallback((next: string[]) => {
    setCompleted(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // storage unavailable (private mode etc.) — progress lives in memory only
    }
  }, []);

  const toggle = useCallback(
    (slug: string) => {
      persist(
        completed.includes(slug)
          ? completed.filter((s) => s !== slug)
          : [...completed, slug]
      );
    },
    [completed, persist]
  );

  const reset = useCallback(() => persist([]), [persist]);

  const isComplete = useCallback(
    (slug: string) => completed.includes(slug),
    [completed]
  );

  return (
    <ProgressContext.Provider value={{ completed, ready, isComplete, toggle, reset }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  return useContext(ProgressContext);
}
