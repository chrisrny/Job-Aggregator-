import bcrypt from "bcrypt";
import { randomUUID } from "crypto";
import pool from "../config/db";
import { signToken } from "../utils/jwt";
import { RegisterDto, LoginDto } from "./auth.dto";

const ADMIN_BOOTSTRAP_EMAILS = (process.env.ADMIN_EMAILS ?? "")
  .split(",")
  .map((s) => s.trim().toLowerCase())
  .filter(Boolean);

const isBootstrapAdmin = (email: string) =>
  ADMIN_BOOTSTRAP_EMAILS.includes(email.toLowerCase());

const cleanName = (value: unknown): string | null => {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (trimmed.length === 0) return null;
  if (trimmed.length > 100) throw new Error("Le nom est trop long (max 100 caractères)");
  return trimmed;
};

const cleanPhone = (value: unknown): string | null => {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (trimmed.length === 0) return null;
  if (trimmed.length > 30) throw new Error("Le numéro de téléphone est trop long (max 30 caractères)");
  return trimmed;
};