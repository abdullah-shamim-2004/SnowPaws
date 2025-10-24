import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import { Children } from "react";
import Home from "../Pages/Home/Home";
import ServiceList from "../Pages/Service/ServiceList";
import ServiceDetails from "../Pages/Service/ServiceDetails";
import AuthLayout from "../Layouts/AuthLayout";
import Login from "../Pages/Auth/Login";
import Register from "../Pages/Auth/Register";
import PrivateRouter from "./PrivateRouter";
import MyProfile from "../Pages/Profile/MyProfile";
import AboutUs from "../Pages/About/AboutUs";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout></HomeLayout>,
    children: [
      {
        index: true,
        element: <Home></Home>,
      },
      {
        path: "/service",
        element: <ServiceList></ServiceList>,
      },
      {
        path: "/service/:id",
        element: (
          <PrivateRouter>
            <ServiceDetails></ServiceDetails>
          </PrivateRouter>
        ),
      },
      {
        path: "/profile",
        element: <MyProfile></MyProfile>,
      },
      {
        path: "/aboutus",
        element: <AboutUs></AboutUs>,
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout></AuthLayout>,
    children: [
      {
        path: "/auth/login",
        element: <Login></Login>,
      },
      {
        path: "/auth/register",
        element: <Register></Register>,
      },
    ],
  },
]);
export default router;
