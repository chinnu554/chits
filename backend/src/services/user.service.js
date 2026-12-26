import User from "../models/user.model.js";
import { throwError } from "../utils/throwError.util.js";
import { hashPassword, comparePassword } from "../utils/bcrypt.util.js";
import { createToken } from "../utils/jwt.util.js";

export const registerUserService = async (userData) => {
    const existingUser = await User.findOne({
        $or: [{ email: userData.email }, { username: userData.username }],
    }).lean();
    if (existingUser) {
        throwError("Email or username already exists", 409);
    }
    const hashedPassword = await hashPassword(userData.password);
    let user = await User.create({
        ...userData,
        password: hashedPassword,
    });
    if (!user) {
        throwError("User not registered", 500);
    }
    user = user.toObject();
    delete user.password;
    return user;
};

export const loginService = async (userData) => {
    const email = userData.email.trim().toLowerCase();
    const existingUser = await User.findOne({ email }).select("+password");
    if (!existingUser) {
        throwError("Invalid email or password", 401);
    }
    const isPasswordValid = await comparePassword(userData.password, existingUser.password);
    if (!isPasswordValid) {
        throwError("Invalid email or password", 401);
    
    }
    const token = createToken(existingUser._id.toString(), existingUser.email);
    const userResponse = existingUser.toObject();
    delete userResponse.password;
    return {
        user: userResponse,
        token,
    };
};

export const getUsersService = async () => {
    const users = await User.find({}).select("-password").lean();
    return users;
};


export const getUsersByUsernameService = async(username) =>{
    const users = await User.find({
        username:username,
    }).select("username email");
    return users
}