import { useState } from "react";
import { useAuth } from "../../../context/AuthContext/useAuth.js";

export function useLogin(){
    const [loading,setLoading] = useState(false);
    const [error,setError] = useState();
    const {login} = useAuth();

    const handleLogin = async (credentials) =>{
        try{
            setLoading(true);
            setError(null);

            await login(credentials);
        }
        catch(err){
            setError(err.message);
        }
        finally{
            setLoading(false);
        }
    }
    return {
        handleLogin,
        loading,
        error
    }
}
