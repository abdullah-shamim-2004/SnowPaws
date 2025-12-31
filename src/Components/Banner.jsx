// src/components/Banner.jsx
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { Link } from "react-router";

const Banner = () => {
  const slides = [
    {
      id: 1,
      img: "https://i.ibb.co.com/zTw6TFD5/winter-pet-2.jpg",
      text: "Keep Your Pets Warm This Winter",
      description:
        "  Cozy winter care services for your furry friends — grooming,warm outfits, nutrition tips and more.",
    },
    {
      id: 2,
      img: "https://i.ibb.co.com/NnFyJgSd/winter-pet-1.jpg",
      text: "Healthy Meals for Happy Pets",
      description:
        "  Cozy winter care services for your furry friends — grooming,warm outfits, nutrition tips and more.",
    },
    {
      id: 3,
      img: "https://i.ibb.co.com/XPBBkZS/winter-pet-3.webp",
      text: "Find the Best Care from Our Vets",
      description:
        "  Cozy winter care services for your furry friends — grooming,warm outfits, nutrition tips and more.",
    },
  ];

  return (
    <div className="w-full">
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        loop={true}
        pagination={{ clickable: true }}
        slidesPerView={1}
        className="h-[80vh]"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              className="relative h-[80vh] w-full bg-center bg-cover flex items-center justify-center"
              style={{
                backgroundImage: `url(${slide.img})`,
              }}
            >
              <div className="absolute inset-0 blur-sm bg-gradient-to-t from-white/50 to-black/50"></div>

              <div className="relative z-10 text-center text-white/90 max-w-2xl px-6">
                <h1 className="text-3xl md:text-5xl font-bold mb-4">
                  {slide.text}
                </h1>
                <p className="text-sm md:text-lg text-gray-200 mb-6">
                  {slide.description}
                </p>
                <div className="flex flex-row gap-3 justify-center ">
                  <Link to="/service">
                    <button className="btn btn-primary">View Services</button>
                  </Link>
                  <Link
                    to={"/contact"}
                    className="btn btn-outline text-white w-fit"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Banner;
