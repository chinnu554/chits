import { Navigate, Outlet } from "react-router-dom";
import Sidebar from "../components/common/Sidebar.jsx";
import { useAuth } from "../context/AuthContext/useAuth.js";

function HomeLayout(){
    const { isAuthenticated, loading } = useAuth();

    if (loading) {
        return <p>Loading...</p>;
    }

    if (!isAuthenticated) {
        return <Navigate to="/auth/login" replace />;
    }

    return(
        <>
        <main>
        
        <Sidebar/>
        <div>
            <Outlet/>
        </div>
        </main>
        </>
    )
}

export default HomeLayout;
