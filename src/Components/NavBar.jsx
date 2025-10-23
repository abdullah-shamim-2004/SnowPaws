import React, { use } from "react";
import { Link, NavLink } from "react-router";
// import { AuthContext } from "../Context/AuthContext";
import { FaUserCircle } from "react-icons/fa";
import AuthContext from "../Context/AuthContext";

const NavBar = () => {
  const { user, UserSignOut } = use(AuthContext);

  const handleSignOut = () => {
    UserSignOut()
      .then(() => {
        alert("You signed out successfully.");
      })
      .catch((error) => {
        console.error(error);
      });
  };

  return (
    <div className="navbar bg-base-100 shadow-sm px-4 md:px-10">
      {/* Navbar Start */}
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>

          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow"
          >
            <li>
              <NavLink to="/">Home</NavLink>
            </li>
            <li>
              <NavLink to="/service">Services</NavLink>
            </li>
            <li>
              <NavLink to="/team">Our Team</NavLink>
            </li>
            <li>{user && <NavLink to="/profile">My Profile</NavLink>}</li>
          </ul>
        </div>

        <Link to="/" className="btn btn-ghost normal-case text-xl font-bold">
          ❄ SnowPaws
        </Link>
      </div>

      {/* Navbar Center */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          <li>
            <NavLink to="/service">Services</NavLink>
          </li>
          <li>
            <NavLink to="/team">Our Team</NavLink>
          </li>
          {/* {user && (
            <li>
              <NavLink to="/profile">My Profile</NavLink>
            </li>
          )} */}
        </ul>
      </div>

      {/* Navbar End */}
      <div className="navbar-end flex items-center gap-3">
        {user ? (
          <>
            <NavLink to="/profile">
              <div className="flex flex-col items-center ">
                <div
                  className="tooltip tooltip-bottom"
                  data-tip={user.displayName || "No User"}
                >
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName || "User"}
                      className="w-10 h-10 rounded-full border cursor-pointer"
                    />
                  ) : (
                    <FaUserCircle className="text-3xl text-gray-600 cursor-pointer" />
                  )}
                </div>
                <p className="text-xs font-semibold">My Profile</p>
              </div>
            </NavLink>

            <button onClick={handleSignOut} className="btn btn-outline btn-sm">
              Logout
            </button>
          </>
        ) : (
          <Link to="/auth/login" className="btn btn-primary btn-sm">
            Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default NavBar;
