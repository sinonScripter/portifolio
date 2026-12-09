import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

export function isChristmasSeason(date: Date = new Date()): boolean {
  return date.getMonth() === 11;
}

export function useChristmasSeason(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => isChristmasSeason(),
    () => false
  );
}
