//! create a routing inside this compo

import { createBrowserRouter } from "react-router-dom";
import Layout from "./Layout";
import CreateUser from "../crud/CreateUser";
import ViewAllUser from "../crud/ViewAllUser";
import ViewSingleUser from "../crud/ViewSingleUser";
import UpdateUser from "../crud/UpdateUser";
import SearchUser from "../crud/SearchUser";
import Register from "../authentication/Register";
import Login from "../authentication/Login";
import PrivateRouting from "../authentication/PrivateRouting";
import ForgotPassword from "../authentication/ForgotPassword";

//? object way routing

export let routing=createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                path: "/create",
                element:<PrivateRouting><CreateUser/></PrivateRouting>
            },
            {
                path: "/viewall",
                element:<PrivateRouting><ViewAllUser/></PrivateRouting>
            },
            {
                path: "/viewsingle/:id",
                element:<PrivateRouting><ViewSingleUser/></PrivateRouting>
            },
            {
                path: "/edit/:id",
                element:<PrivateRouting><UpdateUser/></PrivateRouting>
            },
            {
                path: "/search",
                element:<PrivateRouting><SearchUser/></PrivateRouting>
            },
            {
                path: "/register",
                element:<Register/>
            },
            {
                path: "/login",
                element:<Login/>
            },
            {
                path: "/forgot-password",
                element:<ForgotPassword/>
            }
        ]
    }
])

//?slug --> extra parameter given to url, slug value changes dynamically
