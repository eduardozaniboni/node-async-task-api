import { Request, Response } from "express";
import { generateToken } from "../services/auth.service";

export function login(req: Request, res: Response) {
  const { email, password } = req.body;

  // Login simplificado (mock)
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  // Simulando usuário válido
  const user = {
    id: "user-123",
    email,
  };

  const token = generateToken(user);

  return res.json({ user, token });
}
