import { registerUserService, getUsersService, loginService , getUsersByUsernameService} from "../services/user.service.js";

export const registerUser = async(req,res) =>{
    const response = await registerUserService(req.body);
    res.status(201).json({
        message:"User registered successfully",
        success:true,
        data:response
    })
}

export const login = async(req,res) =>{
    const response = await loginService(req.body);
    res.status(200).json({
        message:"Login successful",
        success:true,
        data:response
    })
}

export const getUsers = async(req,res) =>{
    const response = await getUsersService();
    res.status(200).json({
        message : response.length == 0 ? "No user found" : "Users fetched successfully",
        success:true,
        data : response
    })
}

export const getUsersByUsername = async(req ,res) =>{
    const response = await getUsersByUsernameService(req.user._id ,req.params.username);
    res.status(200).json({
        message:"users fetched successfully",
        success:true,
        data:response
    })
}

export const me = async(req,res) =>{
    res.status(200).json({
        message:"Details fetched successfully",
        success:true,
        data: req.user
    })
}
