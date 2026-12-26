import mongoose from "mongoose";

const friendSchema = new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    friend:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    status:{
        type:String,
        enum:["active","restricted","blocked"],
        default:"active"
    },
    isCloseFriend:{
        type:Boolean,
        default:false
    },
},{
    timestamps:true,
});

const Friend = mongoose.model("Friend",friendSchema);

export default Friend