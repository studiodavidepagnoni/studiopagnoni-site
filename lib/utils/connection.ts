/** Network Information API (Chrome / Edge / alcuni Android). */
export type NetworkInformationLite = {
  saveData?: boolean;
  effectiveType?: string;
  addEventListener?: (type: "change", listener: () => void) => void;
  removeEventListener?: (type: "change", listener: () => void) => void;
};

export function networkInformation(): NetworkInformationLite | undefined {
  if (typeof navigator === "undefined") return undefined;
  return (navigator as Navigator & { connection?: NetworkInformationLite }).connection;
}

/**
 * Risparmio dati esplicito o rete pessima → hero senza download video.
 * Non usare `3g`: Chrome lo riporta spesso anche su Wi‑Fi decente e spegneva i video in home.
 */
export function prefersSaveData(): boolean {
  const conn = networkInformation();
  if (!conn) return false;
  if (conn.saveData) return true;
  const type = conn.effectiveType;
  return type === "slow-2g" || type === "2g";
}
