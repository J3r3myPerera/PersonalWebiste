"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { matches, projects } from "@/lib/content";

type WorkFilter = { tag: string | null; setTag: (tag: string | null) => void };

const Context = createContext<WorkFilter>({ tag: null, setTag: () => {} });

export const useWorkFilter = () => useContext(Context);

/** Shares the chosen filter between the work table and the skills list, and keeps it in the URL. */
export default function WorkFilterProvider({ children }: { children: ReactNode }) {
  const [tag, setTagState] = useState<string | null>(null);

  useEffect(() => {
    const saved = new URLSearchParams(window.location.search).get("show");
    if (saved && projects.some((p) => matches(p, saved))) setTagState(saved);
  }, []);

  const setTag = useCallback((next: string | null) => {
    setTagState(next);
    const url = new URL(window.location.href);
    if (next) url.searchParams.set("show", next);
    else url.searchParams.delete("show");
    window.history.replaceState(window.history.state, "", url);
  }, []);

  const value = useMemo(() => ({ tag, setTag }), [tag, setTag]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
