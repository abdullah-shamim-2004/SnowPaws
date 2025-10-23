import React, { use, useState } from "react";
import AuthContext from "../../Context/AuthContext";
import { Link, useNavigate } from "react-router";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Register = () => {
  const { createUser, setUser, updateUser } = use(AuthContext);
  const [error, setError] = useState("");
  const [ShowPassword, setShowPassword] = useState(false);
  const Navigate = useNavigate();

  const handleRegister = (event) => {
    event.preventDefault();
    const form = event.target;
    const displayName = form.name.value;
    const photoURL = form.photo.value;
    const email = form.email.value;
    const password = form.password.value;
    // Password validation regex
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/;

    if (!passwordRegex.test(password)) {
      setError(
        "Password must contain at least 1 uppercase, 1 lowercase, 1 number, and be at least 6 characters long."
      );
      return;
    }

    //If valid password, clear error
    setError("");

    // With createUser, user will register
    createUser(email, password)
      .then((result) => {
        const user = result.user;
        updateUser({
          displayName,
          photoURL,
        })
          .then(() => {
            setUser({ ...user, displayName, photoURL });
            Navigate("/");
          })
          .catch((error) => {
            console.log(error);
            setUser(user);
          });
      })
      .catch((err) => {
        console.log(err);
      });
  };
  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <div className="card-body ">
          <h2 className="text-2xl font-semibold text-center py-4">
            Register your account
          </h2>
          <form onSubmit={handleRegister} className="fieldset relative">
            {/* Name */}
            <label className="label">Name</label>
            <input
              name="name"
              type="text"
              className="input"
              placeholder="Enter Your Name"
            />
            {/* photo url */}
            <label className="label">Photo URL</label>
            <input
              name="photo"
              type="name"
              className="input"
              placeholder="photo url"
            />

            {/* Email */}
            <label className="label">Email</label>
            <input
              name="email"
              type="email"
              className="input"
              placeholder="Enter Your Email"
            />

            {/* Password */}
            <label className="label">Password</label>
            <input
              name="password"
              type={ShowPassword ? "text" : "password"}
              className="input"
              placeholder="Password"
            />
            <div
              className="absolute right-7 top-[60%] translate-y-[-25%] cursor-pointer text-gray-500"
              onClick={() => setShowPassword(!ShowPassword)}
            >
              {ShowPassword ? <FaEye /> :<FaEyeSlash /> }
            </div>
            <p className="text-xs text-red-500">{error}</p>
            <div className="flex items-center gap-1.5 my-1.5">
              <input type="checkbox" className="checkbox" />
              <p className="text-md">
                Accept <span className="font-semibold">terms & conditions</span>
              </p>
            </div>

            <button className="btn btn-neutral mt-4">Register</button>
            <p className="text-md font-semibold text-center my-1.5">
              Already Have An Account ?{" "}
              <Link className="text-secondary" to="/auth/login">
                Login
              </Link>{" "}
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
