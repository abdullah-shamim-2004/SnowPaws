import React, { use, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import AuthContext from "../../Context/AuthContext";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ForgotPassword = () => {
  const { forgotPassword } = use(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();

  const [email, setEmail] = useState(location.state?.email || "");

  const handleReset = (e) => {
    e.preventDefault();

    if (!email) {
      toast.error("Please enter your email address❗");
      return;
    }

    forgotPassword(email)
      .then(() => {
        toast.success("✅ Password reset email sent! Check your inbox.");

        setTimeout(() => {
          window.open("https://mail.google.com", "_blank");
          navigate("/auth/login");
        }, 2000);
      })
      .catch((error) => {
        toast.error(` ${error.message}`);
      });
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-base-200 px-4">
      <ToastContainer position="top-center" />
      <div className="card w-full max-w-md bg-base-100 shadow-lg">
        <div className="card-body">
          <h2 className="text-2xl font-bold text-center text-primary mb-6">
            Reset Your Password
          </h2>

          <form onSubmit={handleReset}>
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Email</span>
              </label>
              <input
                type="email"
                placeholder="Enter your registered email"
                className="input input-bordered w-full"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary w-full mt-6">
              Send Reset Link
            </button>
          </form>

          <p className="text-center mt-4 text-sm text-gray-500">
            Remember your password?{" "}
            <a
              onClick={() => navigate("/auth/login")}
              className="text-primary font-medium hover:underline cursor-pointer"
            >
              Back to Login
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
