import { objectIdValidator } from "./object.validation.js";
import {z} from "zod";

export const createRequestParamsValidator = z.object({
    recipient: objectIdValidator
});

export const createRequestValidator = z.object({
    status:z.enum(["pending","accepted","rejected"]).default("pending")
})

export const acceptRequestParamsValidator = z.object({
  sender: objectIdValidator
});

export const rejectRequestParamsValidator = z.object({
    sender:objectIdValidator
})