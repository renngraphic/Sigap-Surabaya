import { randomInt } from "node:crypto";

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function generateTrackingCode(now = new Date()): string {
  // Surabaya is UTC+7; use local date so the code matches the reporter's day.
  const local = new Date(now.getTime() + 7 * 60 * 60 * 1000);
  const date = local.toISOString().slice(0, 10).replaceAll("-", "");
  let suffix = "";
  for (let i = 0; i < 6; i += 1) suffix += ALPHABET[randomInt(ALPHABET.length)];
  return `SS-${date}-${suffix}`;
}
