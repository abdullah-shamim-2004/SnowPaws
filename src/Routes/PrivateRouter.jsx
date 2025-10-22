import React, { use } from "react";
import AuthContext from "../Context/AuthContext";
import { Navigate } from "react-router";
import Loading from "../Pages/Loader/Loading";

const PrivateRouter = ({ children }) => {
  const { user, loading } = use(AuthContext);
  if (loading) {
    return <Loading></Loading>;
  }
  if (user && user.email) {
    return children;
  } else {
    return <Navigate to="/auth/login"></Navigate>;
  }
};

export default PrivateRouter;
