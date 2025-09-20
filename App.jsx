import ReactDOM from "react-dom/client";
import Heading from "./src/components/Heading";
import Body from "./src/components/Body";
import { createBrowserRouter,RouterProvider } from "react-router-dom";
import About from "./src/components/About";
import Error from "./src/components/Error";
import Contact from "./src/components/Contact";
import { Outlet } from "react-router-dom";
import RestaurantManu from "./src/components/RestaurantManu";
import { useParams } from "react-router-dom";
// import Grocery from "./src/components/Grocery";
import { lazy, Suspense } from "react";
const Grocery=lazy(()=>
    import("./src/components/Grocery"));

const AppLayout=()=>{
    return(<div className="main-container">
        <Heading></Heading>
        <Outlet></Outlet>

    </div>) ;
};
const applayout=createBrowserRouter([
    {
        path:"/",
        element:<AppLayout></AppLayout>,
        children:[
           {
             path:"/",
             element:<Body></Body>
           },
            
             {
        path:"/about",
        element:<About></About>
         },
        {
        path:"/contact",
        element:<Contact></Contact>
        },{
            path:"/res/:resId",
            element:<RestaurantManu></RestaurantManu>
        },{
            path:"/grocery",
            element: <Suspense fallback="Loading...">
                <Grocery></Grocery>
            </Suspense>
        }
        ],
        errorElement:<Error></Error>
    },
    
])
const root=ReactDOM.createRoot(document.getElementById("root"))
root.render(<RouterProvider router={applayout}/>);