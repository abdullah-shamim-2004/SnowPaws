import React from "react";
import NavBar from "../Components/NavBar";
import { Outlet } from "react-router";

const AuthLayout = () => {
  return (
    <div className="max-w-screen-2xl mx-auto ">
      <NavBar></NavBar>
      <Outlet></Outlet>
    </div>
  );
};

export default AuthLayout;
