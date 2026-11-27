import type { ReactNode } from "react";

export type IconName = "plane" | "bed" | "bus" | "train" | "sun" | "arrow" | "swap" | "calendar" | "user" | "pin" | "menu" | "close";

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    plane: <><path d="M22 2 9.6 14.4"/><path d="m22 2-7.9 20-4.5-7.6L2 9.9 22 2Z"/></>,
    bed: <><path d="M3 5v14M21 19v-7a2 2 0 0 0-2-2H3M7 10V6h5a2 2 0 0 1 2 2v2M3 15h18"/></>,
    bus: <><rect x="4" y="3" width="16" height="16" rx="3"/><path d="M4 11h16M8 7h.01M16 7h.01M7 19v2M17 19v2"/><circle cx="8" cy="15" r="1"/><circle cx="16" cy="15" r="1"/></>,
    train: <><rect x="5" y="2" width="14" height="17" rx="4"/><path d="M8 22l4-3 4 3M8 6h8M5 11h14"/><circle cx="9" cy="15" r="1"/><circle cx="15" cy="15" r="1"/></>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41"/></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
    swap: <><path d="m7 7-4 4 4 4M3 11h14M17 17l4-4-4-4M21 13H7"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
