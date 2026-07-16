import { SignJWT, jwtVerify, type JWTPayload } from 'jose';
import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';

// ─── Types ──────────────────────────────────────────────────────────────────

export interface AdminTokenPayload extends JWTPayload {
  userId: string;
  email: string;
}

// ─── Constants ──────────────────────────────────────────────────────────────

const COOKIE_NAME = 'admin-token';
const TOKEN_EXPIRY = '7d';
const BCRYPT_ROUNDS = 10;

// ─── Helpers ────────────────────────────────────────────────────────────────

function getJwtSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET environment variable is not set');
  }
  return new TextEncoder().encode(secret);
}

// ─── Password Functions ─────────────────────────────────────────────────────

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, BCRYPT_ROUNDS);
}

export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

// ─── JWT Functions (using jose for Edge runtime compatibility) ───────────────

export async function signToken(payload: {
  userId: string;
  email: string;
}): Promise<string> {
  const token = await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(TOKEN_EXPIRY)
    .sign(getJwtSecret());

  return token;
}

export async function verifyToken(
  token: string
): Promise<AdminTokenPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecret());
    return payload as AdminTokenPayload;
  } catch {
    return null;
  }
}

// ─── Cookie-based Auth Helper ───────────────────────────────────────────────

/**
 * Reads the 'admin-token' cookie from the incoming request,
 * verifies the JWT, and returns the payload or null.
 * Use this in API route handlers to protect admin endpoints.
 */
export async function getAdminFromRequest(): Promise<AdminTokenPayload | null> {
  try {
    const cookieStore = await cookies();
    const tokenCookie = cookieStore.get(COOKIE_NAME);

    if (!tokenCookie?.value) {
      return null;
    }

    return verifyToken(tokenCookie.value);
  } catch {
    return null;
  }
}
