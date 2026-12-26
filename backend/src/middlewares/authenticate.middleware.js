import jwt from "jsonwebtoken";
import env from "../configs/env.config.js";
import { throwError } from "../utils/throwError.util.js";
import User from "../models/user.model.js";

export const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
      throwError("Authentication token required", 401);
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
      throwError("Authentication token required", 401);
    }

    let decoded;
    try {
      decoded = jwt.verify(token, env.secretKey);
    } catch (err) {
      throwError(
        err.name === "TokenExpiredError" ? "Token expired" : "Invalid token",
        401,
      );
    }

    const user = await User.findById(decoded.userId)
      .select("-password")
      .lean();

    if (!user) {
      throwError("User not found", 401);
    }

    req.user = user;

    next();

  } catch (err) {
    next(err);
  }
};
