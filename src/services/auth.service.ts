import jwt, { JwtPayload } from "jsonwebtoken";

const JWT_SECRET = "super-secret-key";

export interface AuthPayload extends JwtPayload {
  id: string;
  email: string;
}

export function generateToken(user: { id: string; email: string }) {
  return jwt.sign(user, JWT_SECRET, {
    expiresIn: "1h",
  });
}

export function verifyToken(token: string): AuthPayload {
  const decoded = jwt.verify(token, JWT_SECRET);

  if (typeof decoded === "string") {
    throw new Error("Invalid token payload");
  }

  return decoded as AuthPayload;
}
