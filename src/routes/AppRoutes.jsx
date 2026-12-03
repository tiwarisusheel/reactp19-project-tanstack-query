import { createBrowserRouter, RouterProvider } from "react-router"
import AuthLayout from "../layout/AuthLayout"
import Login from "../pages/Login"
import Register from "../pages/Register"
import MainLayout from "../layout/MainLayout"
import Home from "../pages/Home"
import { toast } from "react-toastify"
import { useDispatch } from "react-redux"
import { addUser } from "../features/AuthSlice"
import { useEffect } from "react"
import PublicProtectedRoutes from "./protectedRoutes/PublicProtectedRoutes"
import MainProtectedRoutes from "./protectedRoutes/MainProtectedRoutes"
import Shop from "../pages/Shop"
import About from "../pages/About"

const AppRoutes = () => {
  const dispatch = useDispatch();
  const hydrateUser =()=>{
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    console.log("hydrateUser:",loggedInUser)
    if(!loggedInUser){
      toast.error("UnAuthorized user");
      return;
    }

    dispatch(addUser(loggedInUser));
  }

    useEffect(() => {
      hydrateUser();
    }, [])
    

    const router = createBrowserRouter([
        {
          path:"/",
          element:<PublicProtectedRoutes />,
          children:[
           {
               path:"",
             element:<AuthLayout />,
             children:[
            {
              path:"",
              element:<Login />
            },
            {
              path:"register",
              element:<Register />
            }
          ]
           }
          ]
        },
        {
          path:"/main",
          element:<MainProtectedRoutes />,
          children:[
            {
            path:"",
            element:<MainLayout />,
          children:[
            {
              path:"",
              element:<Home />,
            },
             {
              path:"shop",
              element:<Shop />,
            },
             {
              path:"about",
              element:<About />,
            },
          ]
            }
          ]
        }
    ])
  return <RouterProvider router={router} />
}

export default AppRoutes