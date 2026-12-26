import express from "express";
import { asyncHandler } from "../middlewares/asyncHandler.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { registerUserValidator, loginValidator , usernameValidator} from "../validator/user.validation.js";
import { registerUser, getUsers, login, me ,getUsersByUsername } from "../controllers/user.controller.js";
import { authenticate } from "../middlewares/authenticate.middleware.js";
import { requireAdmin } from "../middlewares/authorize.middleware.js";
import { rateLimiter } from "../middlewares/rateLimiter.middleware.js";

const userRouter = express.Router();

userRouter.post("/register", rateLimiter("user-register", 60, 5), validate(registerUserValidator), asyncHandler(registerUser));
userRouter.post("/login", rateLimiter("user-login", 15, 5), validate(loginValidator), asyncHandler(login));
userRouter.get("/", authenticate, rateLimiter("users-list", 1, 60), requireAdmin, asyncHandler(getUsers));
userRouter.get("/me", authenticate, rateLimiter("user-me", 1, 60), asyncHandler(me));
userRouter.get("/:username",rateLimiter("user-list",1,100),authenticate,validate(usernameValidator,"params"),asyncHandler(getUsersByUsername))

export default userRouter;

