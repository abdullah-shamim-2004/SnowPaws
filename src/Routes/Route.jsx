import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import { Children } from "react";
import Home from "../Pages/Home/Home";
import ServiceList from "../Pages/Service/ServiceList";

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
    ],
  },
]);
export default router;
