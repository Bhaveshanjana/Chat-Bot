import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "changeme";

export function getUserFromToken(token: string | undefined): any | null {
  if (!token) return null;
  try {
    const user = jwt.verify(token, JWT_SECRET);
    return user;
  } catch {
    return null;
  }
} 