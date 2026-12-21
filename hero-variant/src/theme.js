import { useSyncExternalStore } from "react";

const root = document.documentElement;
const getMode = () => root.dataset.mode || "dark";
const subscribers = new Set();

function subscribe(listener) {
  subscribers.add(listener);
  return () => subscribers.delete(listener);
}

export function useMode() {
  return useSyncExternalStore(subscribe, getMode);
}

export function toggleMode() {
  const mode = getMode() === "light" ? "dark" : "light";
  root.dataset.mode = mode;
  document.querySelector('meta[name="theme-color"]').content =
    mode === "light" ? "#ffffff" : "#000000";
  try {
    localStorage.setItem("cable-hero.theme", mode);
  } catch {
    // The switch still works when browser storage is disabled.
  }
  subscribers.forEach((listener) => listener());
}
