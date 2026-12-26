import express from "express";
import { validate } from "../middlewares/validate.middleware.js";
import { authenticate } from "../middlewares/authenticate.middleware.js";
import { getFriendByIdParams, toggleFriendParamsValidator } from "../validator/friend.validator.js";
import {
  getAllFriends,
  getFriendById,
  toggleCloseFriend
} from "../controllers/friend.controller.js";
import { asyncHandler } from "../middlewares/asyncHandler.middleware.js";
import { rateLimiter } from "../middlewares/rateLimiter.middleware.js";

const friendRouter = express.Router();

friendRouter.get(
  "/",
  authenticate,
  rateLimiter("friends-list", 1, 60),
  asyncHandler(getAllFriends)
);

friendRouter.post(
  "/close-friend/:friend",
  authenticate,
  rateLimiter("friend-close-toggle", 15, 20),
  validate(toggleFriendParamsValidator, "params"),
  asyncHandler(toggleCloseFriend)
);

friendRouter.get(
  "/:friend",
  authenticate,
  rateLimiter("friend-details", 15, 20),
  validate(getFriendByIdParams, "params"),
  asyncHandler(getFriendById)
);


export default friendRouter;
