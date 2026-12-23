import jwt from "jsonwebtoken";
import AppError from "../utils/AppError.js";

export const protect = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(
      new AppError("Authentication required", 401)
    );
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET,
      { algorithms: ["HS256"] }
    );

    if (!decoded.userId) {
      return next(new AppError("Invalid token", 401));
    }

    req.user = {
      id: decoded.userId,
    };

    next();

  } catch (error) {
    return next(
      new AppError("Invalid or expired token", 401)
    );
  }
};