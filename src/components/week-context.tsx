"use client";

import { createContext, useContext, useState } from "react";

const WeekContext = createContext<{ count: number; setCount: (n: number) => void } | null>(null);

/** The number of training days chosen in the week builder, shared with the enquiry form. */
export function WeekProvider({ children }: { children: React.ReactNode }) {
  const [count, setCount] = useState(4);
  return <WeekContext value={{ count, setCount }}>{children}</WeekContext>;
}

export function useWeek() {
  const value = useContext(WeekContext);
  if (!value) throw new Error("useWeek needs WeekProvider");
  return value;
}
