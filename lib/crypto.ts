import crypto from "node:crypto";
import { requireEnv } from "@/lib/env";

function keyBuffer() {
  const raw = requireEnv("ENCRYPTION_KEY");
  const key = raw.length === 64 ? Buffer.from(raw, "hex") : Buffer.from(raw);
  if (key.length !== 32) throw new Error("ENCRYPTION_KEY must be 32 bytes or 64 hex characters.");
  return key;
}

export function encryptSecret(value: string) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", keyBuffer(), iv);
  const encrypted = Buffer.concat([cipher.update(value, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `${iv.toString("base64")}.${tag.toString("base64")}.${encrypted.toString("base64")}`;
}

export function decryptSecret(payload: string) {
  const [iv, tag, encrypted] = payload.split(".").map((part) => Buffer.from(part, "base64"));
  const decipher = crypto.createDecipheriv("aes-256-gcm", keyBuffer(), iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(encrypted), decipher.final()]).toString("utf8");
}
