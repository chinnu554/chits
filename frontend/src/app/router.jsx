import { createBrowserRouter } from "react-router-dom";
import HomeLayout from "../layouts/HomeLayout";
import HomePage from "../pages/HomePage.jsx";
import ResultPage from "../pages/ResultPage.jsx";
import RequestPage from "../pages/RequestPage.jsx";
import NotFound from "../pages/NotFound.jsx";


import AuthLayout from "../layouts/AuthLayout.jsx";
import LoginPage from "../pages/LoginPage.jsx";
import RegisterPage from "../pages/RegisterPage.jsx";


    const router = createBrowserRouter([
        {
            path:"/",
            element:<HomeLayout/>,
            children:[
                {
                    index:true,
                    element:<HomePage/>
                },
                {
                    path:"result",
                    element:<ResultPage/>
                },
                {
                    path:'request',
                    element:<RequestPage/>
                },
                {
                    path:"*",
                    element:<NotFound/>
                }
            ]

        },
        {
            path:"/auth",
            element:<AuthLayout/>,
            children:[
                {
                    path:"login",
                    element:<LoginPage/>
                },
                {
                    path:"register",
                    element:<RegisterPage/>
                }
            ]
        }
    ])


export default router;