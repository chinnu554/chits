import express from "express";
import { validate } from "../middlewares/validate.middleware.js";
import { authenticate } from "../middlewares/authenticate.middleware.js";
import {
  createRequestParamsValidator,
  createRequestValidator,
  acceptRequestParamsValidator,
  rejectRequestParamsValidator,
} from "../validator/request.validation.js";
import { rateLimiter } from "../middlewares/rateLimiter.middleware.js";
import { asyncHandler } from "../middlewares/asyncHandler.middleware.js";
import {
  createRequest,
  acceptRequest,
  rejectRequest,
  getAllSentRequests,
  getAllReceivedRequests,
} from "../controllers/request.controller.js";

const requestRouter = express.Router();

requestRouter.post(
  "/create/:recipient",
  authenticate,
  rateLimiter("request-create", 60, 20),
  validate(createRequestParamsValidator, "params"),
  validate(createRequestValidator),
  asyncHandler(createRequest),
);

requestRouter.post(
  "/accept/:sender",
  authenticate,
  rateLimiter("request-accept", 60, 30),
  validate(acceptRequestParamsValidator, "params"),
  asyncHandler(acceptRequest),
);

requestRouter.delete(
  "/reject/:sender",
  authenticate,
  rateLimiter("request-reject", 60, 30),
  validate(rejectRequestParamsValidator, "params"),
  asyncHandler(rejectRequest),
);

requestRouter.get(
  "/sent",
  authenticate,
  rateLimiter("request-sent", 1, 100),
  asyncHandler(getAllSentRequests),
);
requestRouter.get(
  "/received",
  authenticate,
  rateLimiter("request-received", 1, 100),
  asyncHandler(getAllReceivedRequests),
);
export default requestRouter;
