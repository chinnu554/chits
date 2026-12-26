import User from "../models/user.model.js";
import { throwError } from "../utils/throwError.util.js";
import { hashPassword, comparePassword } from "../utils/bcrypt.util.js";
import { createToken } from "../utils/jwt.util.js";
import Friend from "../models/friend.model.js";
import Request from "../models/request.model.js";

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
  const isPasswordValid = await comparePassword(
    userData.password,
    existingUser.password,
  );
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

export const getUsersByUsernameService = async (userId, username) => {
  const user = await User.findOne({
    username: username,
  })
    .select("username email")
    .lean();
  if (!user) {
    throwError("User not found", 404);
  }
  const isFriend = await Friend.findOne({
    $or: [
      {
        user: user._id,
        friend: userId,
      },
      {
        friend: user._id,
        user: userId,
      },
    ],
  });

  const isRequested = await Request.findOne({
    $or: [
      { sender: user._id, recipient: userId },
      { sender: userId, recipient: user._id },
    ],
  });

  user.friends = Boolean(isFriend);
  user.requested = Boolean(isRequested);
  user.requestDirection = isRequested
    ? isRequested.sender._id.toString() === userId.toString()
      ? "sent"
      : "received"
    : "none";

  return user;
};
