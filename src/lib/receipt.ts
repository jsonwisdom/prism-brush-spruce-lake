import { CANONICAL_RECORD } from "@/lib/ledger-data";

export type WitnessRecord = {
  at: string;
  contentHash: string;
  witnessHash: string;
};

const STORAGE_KEY = "living-ledger-witness-v1";

export async function sha256Hex(text: string): Promise<string> {
  const data = new TextEncoder().encode(text);
  const buf = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(buf)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function contentHash(): Promise<string> {
  return sha256Hex(CANONICAL_RECORD);
}

export async function makeWitness(at = new Date().toISOString()): Promise<WitnessRecord> {
  const content = await contentHash();
  const witnessHash = await sha256Hex(`${content}\nWITNESS_AT:${at}`);
  return { at, contentHash: content, witnessHash };
}

export function loadWitness(): WitnessRecord | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as WitnessRecord;
    if (!parsed.at || !parsed.contentHash || !parsed.witnessHash) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveWitness(record: WitnessRecord) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
}

export function clearWitness() {
  window.localStorage.removeItem(STORAGE_KEY);
}

export function shortHash(hex: string, n = 12): string {
  return hex.slice(0, n);
}
