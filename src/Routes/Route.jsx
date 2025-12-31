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
import ForgotPassword from "../Pages/Auth/ForgotPassword";
import ErrorPage from "../Pages/Error/ErrorPage";
import Contact from "../Pages/Contact/contact";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout></HomeLayout>,
    errorElement: <ErrorPage></ErrorPage>,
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
        element: (
          <PrivateRouter>
            <MyProfile></MyProfile>
          </PrivateRouter>
        ),
      },
      {
        path: "/aboutus",
        element: <AboutUs></AboutUs>,
      },
      {
        path: "/contact",
        element: <Contact></Contact>,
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
      {
        path: "/auth/forgot-password",
        element: <ForgotPassword></ForgotPassword>,
      },
    ],
  },
]);
export default router;
