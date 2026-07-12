import { useSyncExternalStore } from "react";

function subscribe() {
  return () => {};
}

/**
 * Returns true only once the component has hydrated on the client.
 * Avoids the setState-in-effect anti-pattern for client-only rendering.
 */
export function useMounted() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}