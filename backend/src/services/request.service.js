import Request from "../models/request.model.js";
import User from "../models/user.model.js";
import Friend from "../models/friend.model.js";
import { throwError } from "../utils/throwError.util.js";

export const createRequestService = async (userId, requestData) => {
  const sender = userId;
  const { recipient, status } = requestData;
  if (sender == recipient) {
    throwError("You cant send request to yourself", 400);
  }
  const checkFriend = await Friend.findOne({
    $or: [
      { user: sender, friend: recipient },
      { user: recipient, friend: sender },
    ],
  });
  if (checkFriend) {
    throwError("Friendship already exist");
  }
  const checkRequest = await Request.findOne({
    $or: [
      { sender: sender, recipient: recipient },
      { sender: recipient, recipient: sender },
    ],
  });
  if (checkRequest) {
    throwError("Request already exist", 400);
  }
  const checkSender = await User.findOne({
    _id: recipient,
  });
  if (!checkSender) {
    throwError("User not found", 400);
  }
  const newRequest = {
    sender,
    recipient,
    status,
  };
  const request = await Request.create(newRequest);
  return request;
};

export const acceptRequestService = async (userId, senderId) => {
  const checkRequest = await Request.findOne({
    sender: senderId,
    recipient: userId,
  });
  if (!checkRequest) {
    throwError("Request not found", 400);
  }
  const friend = await Friend.create({
    user: userId,
    friend: senderId,
  });
  await Request.deleteOne({ _id: checkRequest._id });
  return friend;
};

export const rejectRequestService = async (userId, senderId) => {
  const checkRequest = await Request.findOne({
    sender: senderId,
    recipient: userId,
    status: "pending",
  });

  if (!checkRequest) {
    throwError("Request not found", 404);
  }

  checkRequest.status = "rejected";

  await checkRequest.save();

  return checkRequest;
};

export const getAllRequestsService = async(userId) =>{
   const requests = await Request.find({
    $or:[
      {
        sender:userId
      },
      {
        recipient:userId
      }
    ]
   }).populate("sender","username email").populate("recipient","username email").lean();

   let sentRequests = [];
   let receivedRequests = [];

   for(const request of requests){
    if(request.sender._id.toString() === userId.toString()){
      sentRequests.push({
        userId:request.recipient._id,
        username:request.recipient.username,
        email:request.recipient.email
      })
    }
    else{
      receivedRequests.push({
        userId:request.sender._id,
        username:request.sender.username,
        email:request.sender.email
      })
    }
   }

   return {
    sentRequests , receivedRequests
   }
   

}