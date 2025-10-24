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
            <div className="relative  h-[80vh] w-full flex flex-col md:flex-row">
              <div
                className="md:w-1/2 w-full h-64 md:h-full bg-center bg-cover"
                style={{
                  backgroundImage: `url(${slide.img})`,
                }}
                aria-hidden="true"
              />
              <div className="  md:w-1/2 w-full flex items-center justify-center bg-gradient-to-r from-white/50 to-black/50 p-8">
                <div className="text-center md:text-left max-w-xl text-white">
                  <h1 className="text-2xl md:text-4xl font-bold leading-tight">
                    {slide.text}
                  </h1>
                  <p className="mt-4 text-sm md:text-base text-gray-100">
                    {slide.description}
                  </p>

                  <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
                    <Link to="/service">
                      <button className="btn btn-primary">View Services</button>
                    </Link>
                    <button className="btn btn-outline text-white">
                      Contact Us
                    </button>
                  </div>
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
