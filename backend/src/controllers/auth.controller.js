import {
  registerSchema,
  loginSchema,
} from "../validators/auth.validator.js";

import {
  registerUser,
  loginUser,
  getUserProfile,
} from "../services/auth.service.js";

import asyncHandler from "../utils/asyncHandler.js";
import AppError from "../utils/AppError.js";

export const register = asyncHandler(async (req, res) => {
  const result = registerSchema.safeParse(req.body);

  if (!result.success) {
    throw new AppError(
      result.error.issues[0].message,
      400
    );
  }

  const data = await registerUser(result.data);

  res.status(201).json({
    success: true,
    message: "Registration successful",
    data,
  });
});

export const login = asyncHandler(async (req, res) => {
  const result = loginSchema.safeParse(req.body);

  if (!result.success) {
    throw new AppError(
      result.error.issues[0].message,
      400
    );
  }

  const data = await loginUser(result.data);

  res.status(200).json({
    success: true,
    message: "Login successful",
    data,
  });
});

export const getMe = asyncHandler(async (req, res) => {
  const user = await getUserProfile(req.user.id);

  res.status(200).json({
    success: true,
    data: user,
  });
});