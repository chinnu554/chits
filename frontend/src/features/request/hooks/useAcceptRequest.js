import { useRequest } from "../../../context/RequestContext/useRequest.js";
import { useState } from "react";
import { useRequest } from "../../../context/RequestContext/useRequest.js";

export function useAcceptRequest(){
    const [loading, setLoading] = useState(false);
    const [error,setError] = useState(null);
    const {acceptRequest} = useRequest();

    async function handleAcceptRequest(userId){
        setLoading(true);
        setError(false);
        try{
            const requset = await acceptRequest(userId);
            return requset;
        }
        catch(err){
            setError(err instanceof Error ? err.message : String(err));
        }
        finally{
            setLoading(false);
        }
    }
    return {
        handleAcceptRequest , loading , error
    }
}