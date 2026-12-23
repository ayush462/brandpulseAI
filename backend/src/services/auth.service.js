import bcrypt from "bcryptjs";

import {
  findUserByEmail,
  createUser,
  findUserById,
} from "../repositories/user.repository.js";

import { generateToken } from "../utils/jwt.js";
import AppError from "../utils/AppError.js";

export const registerUser = async (data) => {
  const { name, email, password } = data;

  const existingUser = await findUserByEmail(email);

  if (existingUser) {
    throw new AppError("Email already registered", 409);
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const user = await createUser(
    name,
    email,
    passwordHash
  );

  const token = generateToken(user.id);

  return { user, token };
};

export const loginUser = async (data) => {
  const { email, password } = data;

  const user = await findUserByEmail(email);

  if (!user) {
    throw new AppError("Invalid credentials", 401);
  }

  const isPasswordValid = await bcrypt.compare(
    password,
    user.password_hash
  );

  if (!isPasswordValid) {
    throw new AppError("Invalid credentials", 401);
  }

  const token = generateToken(user.id);

  const safeUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    created_at: user.created_at,
  };

  return {
    user: safeUser,
    token,
  };
};

export const getUserProfile = async (userId) => {
  const user = await findUserById(userId);

  if (!user) {
    throw new AppError("User not found", 404);
  }

  return user;
};