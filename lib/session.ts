import { cookies } from "next/headers";
import { createHmac, timingSafeEqual } from "node:crypto";

function sign(value: string) {
  const secret = process.env.SESSION_SECRET;

  if (!secret) {
    throw new Error("SESSION_SECRET is missing");
  }

  return createHmac("sha256", secret).update(value).digest("hex");
}

export async function createSession(userId: string) {
  const expires = Date.now() + 24 * 60 * 60 * 1000;

  const value = `${userId}.${expires}`;
  const signature = sign(value);

  const cookieStore = await cookies();

  cookieStore.set("session", `${value}.${signature}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 86400,
  });
}

export async function getSession() {
  const cookieStore = await cookies();
  const session = cookieStore.get("session")?.value;

  if (!session) return null;

  const parts = session.split(".");

  if (parts.length !== 3) return null;

  const [userId, expires, signature] = parts;

  if (!/^[a-f0-9]{64}$/.test(signature)) return null;

  const expected = sign(`${userId}.${expires}`);

  if (
    !timingSafeEqual(
      Buffer.from(signature, "hex"),
      Buffer.from(expected, "hex"),
    )
  ) {
    return null;
  }

  if (!Number.isFinite(Number(expires)) || Date.now() >= Number(expires)) {
    return null;
  }

  return userId;
}

export async function deleteSession() {
  const cookieStore = await cookies();
  cookieStore.delete("session");
}
