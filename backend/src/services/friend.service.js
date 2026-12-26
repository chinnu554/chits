import Friend from "../models/friend.model.js";
import { throwError } from "../utils/throwError.util.js";

export const getAllFriendsService = async (user) => {
  const friends = await Friend.find({
    $or: [{ user: user }, { friend: user }],
  })
    .populate("user", "username email")
    .populate("friend", "username email");

  const friendList = friends.map((item) => {
    const isUser = item.user._id.toString() === user.toString();
    return {
      friend: isUser ? item.friend : item.user,
      isCloseFriend: item.isCloseFriend,
      friendshipId: item._id,
    };
  });
  return friendList;
};

export const getFriendByIdService = async (user, friend) => {
  const friendDetails = await Friend.findOne({
    $or: [
      { user, friend },
      { user: friend, friend: user },
    ],
  })
    .populate("user", "username email")
    .populate("friend", "username email");

  if (!friendDetails) {
    throwError("No friend found", 404);
  }

  return friendDetails;
};


export const toggleCloseFriendService = async (user, friend) => {
  const checkFriend = await Friend.findOne({
    $or: [
      { user, friend },
      { user: friend, friend: user },
    ],
  });
  if (!checkFriend) {
    throwError("No friend found", 400);
  }
  if (checkFriend.isCloseFriend == true) {
    checkFriend.isCloseFriend = false;
    await checkFriend.save();
    return;
  }
  checkFriend.isCloseFriend = true;
  await checkFriend.save();
  return checkFriend;
};
