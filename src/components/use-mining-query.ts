"use client";

import { useSyncExternalStore } from "react";

function subscribe(sync: () => void) {
  window.addEventListener("popstate", sync);
  window.addEventListener("miningscenario", sync);
  return () => {
    window.removeEventListener("popstate", sync);
    window.removeEventListener("miningscenario", sync);
  };
}

export function useMiningQuery() {
  return useSyncExternalStore(subscribe, () => location.search, () => "");
}

export function replaceMiningQuery(path: string) {
  window.history.replaceState(null, "", path);
  window.dispatchEvent(new Event("miningscenario"));
}
