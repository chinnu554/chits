import bcrypt from "bcryptjs";
import env from "../configs/env.config.js";

export const hashPassword = async (password) => {
    if (!password) {
        throw new Error("Password is required for hashing");
    }
    const saltRounds = parseInt(env.saltNumber, 10) || 10
    return  bcrypt.hash(password, saltRounds);
};

export const comparePassword = async (password, hashedPassword) => {
    if (!password || !hashedPassword) {
        return false;
    }

    return await bcrypt.compare(password, hashedPassword);
};