import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import { Children } from "react";
import Home from "../Pages/Home";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout></HomeLayout>,
    children: [
      {
        index: true,
        element: <Home></Home>,
      },
    ],
  },
]);
export default router;
