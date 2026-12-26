import { useState } from "react";
import { useAuth } from "../../../context/AuthContext/useAuth.js";
import { useAppNavigate } from "../../../hooks/useAppNavigate.js";

export function useLogout(){
    const [loading,setLoading] = useState(false);
    const [error , setError] = useState(null);
    const {logout} = useAuth();
    const navigate = useAppNavigate();

    async function handleLogout(){
        try{
            setLoading(true);
            setError(null);

            await logout();
            navigate.replace("/auth/login");
        }
        catch(err){
            setError(err?.message);
        }
        finally{
            setLoading(false);
        }
    }
    return {handleLogout , loading , error}
}
