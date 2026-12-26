import {
    acceptRequestService,
    createRequestService,
    getAllRequestsService,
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

export const getAllRequests = async(req , res)=>{
    const response = await getAllRequestsService(req.user._id);
    res.status(200).json({
        message:"Data fetched",
        success:true,
        data:response
    })
}
