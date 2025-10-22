import React, { use } from "react";
import AuthContext from "../../Context/AuthContext";
import { Link } from "react-router";

const Register = () => {
  const { createUser, setUser } = use(AuthContext);

  const handleRegister = (event) => {
    event.preventDefault();
    const form = event.target;
    const name = form.name.value;
    const photo = form.photo.value;
    const email = form.email.value;
    const password = form.password.value;
    console.log(name, photo, email, password);
    // With createUser, user will register
    createUser(email, password)
      .then((result) => {
        const user = result.user;
        setUser(user);
      })
      .catch((err) => {
        console.log(err);
      });
  };
  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <div className="card-body">
          <h2 className="text-2xl font-semibold text-center py-4">
            Register your account
          </h2>
          <form onSubmit={handleRegister} className="fieldset">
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
              type="password"
              className="input"
              placeholder="Password"
            />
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
