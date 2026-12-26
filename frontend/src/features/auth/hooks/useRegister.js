import { useState } from "react";
import { useAuth } from "../../../context/AuthContext/useAuth.js";
import { useAppNavigate } from "../../../hooks/useAppNavigate.js";

export function useRegister() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const { registerUser } = useAuth();
    const navigate = useAppNavigate();

    const handleRegister = async (userData) => {
        try {
            setLoading(true);
            setError(null);
            await registerUser(userData);
            navigate.replace("/auth/login");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return { handleRegister, loading, error };
}
