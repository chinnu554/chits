import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAppNavigate } from "../../../hooks/useAppNavigate.js";
import { useAuth } from "../../../context/AuthContext/useAuth.js";
import { useRegister } from "../hooks/useRegister.js";

function RegisterForm() {
    const { handleRegister, loading, error } = useRegister();
    const { isAuthenticated } = useAuth();
    const navigate = useAppNavigate();
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        isPrivateAccount: false,
    });

    useEffect(() => {
        if (isAuthenticated) {
            navigate.replace("/");
        }
    }, [isAuthenticated, navigate]);

    const onChange = (event) => {
        const { name, value, type, checked } = event.target;
        setFormData((current) => ({
            ...current,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const onSubmit = async (event) => {
        event.preventDefault();
        await handleRegister(formData);
    };

    return (
        <>
            <h1>Register</h1>
            <form onSubmit={onSubmit}>
                <label htmlFor="register-username">Username</label>
                <input
                    id="register-username"
                    name="username"
                    value={formData.username}
                    onChange={onChange}
                    minLength={3}
                    maxLength={30}
                    required
                />

                <label htmlFor="register-email">Email</label>
                <input
                    id="register-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={onChange}
                    required
                />

                <label htmlFor="register-password">Password</label>
                <input
                    id="register-password"
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={onChange}
                    minLength={8}
                    maxLength={128}
                    required
                />

                <label>
                    <input
                        name="isPrivateAccount"
                        type="checkbox"
                        checked={formData.isPrivateAccount}
                        onChange={onChange}
                    />
                    Private account
                </label>

                <button type="submit" disabled={loading}>
                    {loading ? "Creating account..." : "Register"}
                </button>

                {error && <p>{error}</p>}
            </form>
            <Link to="/auth/login">Already have an account?</Link>
        </>
    );
}

export default RegisterForm;
