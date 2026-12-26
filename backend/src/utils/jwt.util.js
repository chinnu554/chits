import jwt from "jsonwebtoken";
import env from "../configs/env.config.js";
import { throwError } from "./throwError.util.js";

export const createToken = (userId , email) =>{
    const token = jwt.sign(
        {userId , email},
        env.secretKey,
        {expiresIn : env.expiresIn}
    )
    if(!token){
        throwError("Failed to create a token");
    }
    return token;
}