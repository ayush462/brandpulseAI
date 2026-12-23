import bcrypt from "bcryptjs";

import {
  findUserByEmail,
  createUser,
  findUserById,
} from "../repositories/user.repository.js";

import { generateToken } from "../utils/jwt.js";

export const registerUser = async (data) => {
  const { name, email, password } = data;

  const existingUser = await findUserByEmail(email);

  if (existingUser) {
    const error = new Error("Email already registered");
    error.statusCode = 409;
    throw error;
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
    const error = new Error("Invalid credentials");
    error.statusCode = 401;
    throw error;
  }

  const isPasswordValid = await bcrypt.compare(
    password,
    user.password_hash
  );

  if (!isPasswordValid) {
    const error = new Error("Invalid credentials");
    error.statusCode = 401;
    throw error;
  }

  const token = generateToken(user.id);

  const { password_hash, ...safeUser } = user;

  return {
    user: safeUser,
    token,
  };
};

export const getUserProfile = async (userId) => {
  const user = await findUserById(userId);

  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  return user;
};