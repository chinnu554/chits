import {
    acceptRequestService,
    createRequestService,
    getAllReceivedRequestsService,
    getAllSentRequestsService,
    rejectRequestService,
} from "../services/request.service.js";

export const createRequest = async(req , res) =>{
    const response = await createRequestService(req.user._id, {
        recipient: req.params.recipient,
        status: req.body.status
    });
    return res.status(201).json({
        message:"Request created",
        success:true,
        data:response
    })
}

export const acceptRequest = async(req , res) =>{
    const response = await acceptRequestService(req.user._id,req.params.sender);
    res.status(201).json({
        message:"Request accepted successfully",
        success:true,
        data:response
    })
}

export const rejectRequest = async(req ,res) =>{
    const response = await rejectRequestService(req.user._id , req.params.sender);
    res.status(201).json({
        message:"Request rejected successfully",
        success:true,
        data:response
    })
}

export const getAllSentRequests = async(req,res) =>{
    const response = await getAllSentRequestsService(req.user._id);
    res.status(200).json({
        message:"All sent request fetched successfully",
        success:true,
        data:response
    })
}

export const getAllReceivedRequests = async(req,res) =>{
    const response = await getAllReceivedRequestsService(req.user._id);
    res.status(200).json({
        message:"All received request fetched successfully",
        success:true,
        data:response
    })
}
