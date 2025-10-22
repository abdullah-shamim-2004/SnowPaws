import React from "react";
import HeroImg from "../assets/Hero-img.jpeg";

const Banner = () => {
  return (
    <div
      className="h-screen relative bg-cover bg-center"
      style={{ backgroundImage: `url(${HeroImg})` }}
    >
      {/* <img className="h-40 w-2xl" src={HeroImg} alt="" /> */}
    </div>
  );
};

export default Banner;
