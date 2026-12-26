import { objectIdValidator } from "./object.validation.js";
import {z} from "zod";

export const toggleFriendParamsValidator = z.object({
    friend:objectIdValidator,
});

export const getFriendByIdParams = z.object({
    friend:objectIdValidator
})