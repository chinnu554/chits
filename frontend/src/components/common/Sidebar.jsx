import { useLogout } from "../../features/auth/hooks/useLogout.js"
function Sidebar(){
    const {loading , error , handleLogout} = useLogout();
    async function onSubmit(){
        await handleLogout();
    }
    return(
        <>
        <aside>
            <h1>Sidebar</h1>
            <button onClick={onSubmit} disabled={loading}>
                {loading ? "Logging out..." : "Logout"}
            </button>
            {error && <p role="alert">{error}</p>}
        </aside>
        </>
    )
}

export default Sidebar
