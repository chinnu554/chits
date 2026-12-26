import { AuthProvider } from "../context/AuthContext/AuthProvider.jsx";
import { RequestProvider } from "../context/RequestContext/RequestProvider.jsx";
function Provider({children}){
    return(
        <AuthProvider>
           <RequestProvider>
             {children}
           </RequestProvider>
        </AuthProvider>
    )
}

export default Provider;