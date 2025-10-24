import React from "react";
import { FaPaw, FaSnowflake, FaHeart } from "react-icons/fa";

const AboutUs = () => {
  return (
    <section className="bg-base-100 py-16 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* Left Image */}
        <div>
          <img
            src="https://i.ibb.co.com/XPBBkZS/winter-pet-3.webp"
            alt="Pet Winter Care"
            className="rounded-2xl shadow-lg"
          />
        </div>

        {/* Right Content */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 flex items-center gap-2">
            <FaSnowflake /> About SnowPaws
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            At <span className="font-semibold text-primary">SnowPaws</span>, we
            believe every pet deserves warmth, love, and the best care —
            especially during the winter season. From cozy winter coats to
            professional grooming and expert vet consultations, we make sure
            your furry friends stay healthy and happy even in the coldest days.
          </p>
          <p className="text-gray-600 leading-relaxed mb-6">
            Our passionate team of pet care experts and veterinarians are
            dedicated to providing top-quality, compassionate services to ensure
            your pets get the comfort and care they deserve. ❄️
          </p>

          <div className="flex items-center gap-4 text-primary text-xl">
            <div className="flex flex-col items-center">
              <FaPaw />
              <p className="text-sm mt-1 text-gray-500">Pet Friendly</p>
            </div>
            <div className="flex flex-col items-center">
              <FaHeart />
              <p className="text-sm mt-1 text-gray-500">Trusted Care</p>
            </div>
            <div className="flex flex-col items-center">
              <FaSnowflake />
              <p className="text-sm mt-1 text-gray-500">Winter Ready</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
