import mongoose from "mongoose";

const requestSchema  = new mongoose.Schema({
    sender:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    recipient:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    status:{
        type:"String",
        enum:["pending","accepted","rejected"],
        default:"pending"
    }
})

const Request = mongoose.model("Request",requestSchema);

export default Request;