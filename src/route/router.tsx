import { createBrowserRouter } from "react-router-dom";
import Login from "../commonents/page/login/login";
import Layout from "../commonents/layout/layout";
import Home from "../commonents/page/index/home";

export const router = createBrowserRouter([
{
    path:'/',
    element:<Layout/>,
    children:[
        {
            index:true,
            element:<Home/>
        },
        {
            path: 'login',
            element:<Login/>   
        },
    ]}
])