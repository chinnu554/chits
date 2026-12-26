import { toggleCloseFriendService, getAllFriendsService, getFriendByIdService } from "../services/friend.service.js";

export const getAllFriends = async(req,res) =>{
    const response = await getAllFriendsService(req.user._id);
    res.status(200).json({
        message:"Friends fetched successfully",
        success:true,
        data:response
    })
}

export const getFriendById = async(req,res) =>{
    const response = await getFriendByIdService(req.user._id, req.params.friend);
    res.status(200).json({
        message:"Friend fetched successfully",
        success:true,
        data:response
    })
}

export const toggleCloseFriend = async(req ,res) =>{
    const response = await toggleCloseFriendService(req.user._id,req.params.friend);
    res.status(200).json({
        message:"close friend toggled",
        success:true,
        data:response
    })
}

