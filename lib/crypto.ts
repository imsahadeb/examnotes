import crypto from "node:crypto";

const PREFIX = "enc:v1:";

function getEncryptionKey(): Buffer {
  const material =
    process.env.CREDENTIALS_ENCRYPTION_KEY?.trim() ||
    process.env.ADMIN_API_KEY?.trim() ||
    process.env.DATABASE_URL?.trim() ||
    "marketdesk-local-fallback-key-v1";
  return crypto.createHash("sha256").update(material).digest();
}

export function encryptSecret(plaintext: string): string {
  const trimmed = plaintext.trim();
  if (!trimmed) return "";
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", getEncryptionKey(), iv);
  const encrypted = Buffer.concat([
    cipher.update(trimmed, "utf8"),
    cipher.final(),
  ]);
  const tag = cipher.getAuthTag();
  return `${PREFIX}${iv.toString("base64")}:${tag.toString("base64")}:${encrypted.toString("base64")}`;
}

export function decryptSecret(payload: string): string {
  if (!payload) return "";
  if (!payload.startsWith(PREFIX)) {
    return payload;
  }
  const body = payload.slice(PREFIX.length);
  const parts = body.split(":");
  if (parts.length !== 3) {
    throw new Error("Corrupted encrypted secret format");
  }
  const [ivB64, tagB64, ctB64] = parts;
  const iv = Buffer.from(ivB64, "base64");
  const tag = Buffer.from(tagB64, "base64");
  const ciphertext = Buffer.from(ctB64, "base64");

  const decipher = crypto.createDecipheriv("aes-256-gcm", getEncryptionKey(), iv);
  decipher.setAuthTag(tag);
  const decrypted = Buffer.concat([
    decipher.update(ciphertext),
    decipher.final(),
  ]);
  return decrypted.toString("utf8");
}

export function buildSecretHint(secret: string): string {
  const s = secret.trim();
  if (!s) return "";
  if (s.length <= 6) {
    return `${"•".repeat(Math.max(2, s.length - 2))}${s.slice(-2)}`;
  }
  const prefix = s.slice(0, Math.min(4, s.indexOf("-") > 0 && s.indexOf("-") <= 6 ? s.indexOf("-") + 1 : 3));
  return `${prefix}••••${s.slice(-4)}`;
}
