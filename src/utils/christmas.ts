import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * Retorna true apenas durante o mês de dezembro (mês 11 em 0-indexed).
 */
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
