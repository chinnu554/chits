import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useLogin } from "../hooks/useLogin.js";
import { useAppNavigate } from "../../../hooks/useAppNavigate.js";
import { useAuth } from "../../../context/AuthContext/useAuth.js";

function LoginForm() {
    const { handleLogin, loading, error } = useLogin();
    const { isAuthenticated } = useAuth();
    const navigate = useAppNavigate();
    const [credentials, setCredentials] = useState({
        email: "",
        password: "",
    });

    useEffect(() => {
        if (isAuthenticated) {
            navigate.replace("/");
        }
    }, [isAuthenticated, navigate]);

    const onChange = (event) => {
        const { name, value } = event.target;
        setCredentials((current) => ({ ...current, [name]: value }));
    };

    const onSubmit = async (event) => {
        event.preventDefault();
        await handleLogin(credentials);
    };

    return (
        <>
            <h1>Login</h1>
            <form onSubmit={onSubmit}>
                <label htmlFor="login-email">Email</label>
                <input
                    id="login-email"
                    name="email"
                    type="email"
                    value={credentials.email}
                    onChange={onChange}
                    required
                />

                <label htmlFor="login-password">Password</label>
                <input
                    id="login-password"
                    name="password"
                    type="password"
                    value={credentials.password}
                    onChange={onChange}
                    minLength={1}
                    maxLength={128}
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Logging in..." : "Login"}
                </button>

                {error && <p>{error}</p>}
            </form>
            <Link to="/auth/register">Create an account</Link>
        </>
    );
}

export default LoginForm;
