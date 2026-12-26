import { ipKeyGenerator, rateLimit } from "express-rate-limit";
import { MongoRateLimitStore } from "./mongoRateLimitStore.js";

export const rateLimiter = (scope, totalTime, limit) => {
  return rateLimit({
    windowMs: totalTime * 60 * 1000,
    limit,
    store: new MongoRateLimitStore(scope),

    keyGenerator: (req) => {
      const userId = req.user?._id?.toString();
      return userId ?? ipKeyGenerator(req.ip);
    },

    standardHeaders: "draft-8",
    legacyHeaders: false,

    message: {
      success: false,
      message: "Too many requests. Try again later."
    }
  });
};
