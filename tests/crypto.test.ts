import { describe, expect, it } from "vitest";
import { encryptContent } from "../src/utils/crypto";

const ITERATIONS = 100_000;

/** Mirror of the browser-side decryption in EncryptedPost.astro. */
async function decrypt(payload: string, password: string): Promise<string> {
  const raw = Uint8Array.from(atob(payload), (ch) => ch.charCodeAt(0));
  const salt = raw.slice(0, 16);
  const iv = raw.slice(16, 28);
  const tag = raw.slice(28, 44);
  const cipher = raw.slice(44);
  const data = new Uint8Array(cipher.length + tag.length);
  data.set(cipher);
  data.set(tag, cipher.length);
  const material = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveKey"]
  );
  const key = await crypto.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations: ITERATIONS, hash: "SHA-256" },
    material,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"]
  );
  const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, data);
  return new TextDecoder().decode(plain);
}

describe("encryptContent", () => {
  it("round-trips html with the right password", async () => {
    const html = "<h2>Secret</h2><p>Only for readers.</p>";
    const payload = encryptContent(html, "open-sesame");
    expect(payload).not.toContain("Secret");
    await expect(decrypt(payload, "open-sesame")).resolves.toBe(html);
  });

  it("rejects a wrong password", async () => {
    const payload = encryptContent("<p>hidden</p>", "right");
    await expect(decrypt(payload, "wrong")).rejects.toThrow();
  });

  it("uses a fresh salt and iv per call", () => {
    expect(encryptContent("<p>same</p>", "pw")).not.toBe(encryptContent("<p>same</p>", "pw"));
  });
});
