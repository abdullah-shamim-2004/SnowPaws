import React from "react";
import { FaStar } from "react-icons/fa";
import { Link } from "react-router";
import 'animate.css';

const ServiceCard = ({ service }) => {
  const { serviceId, serviceName, price, rating, image } = service;

  return (
    <div className="card bg-base-100 w-fit md:w-96 shadow-md hover:shadow-xl transition duration-300 border border-gray-100 animate__animated hover:animate__pulse">
      <figure className="px-5 pt-5">
        <img
          src={image}
          alt={serviceName}
          className="rounded-xl h-56 w-full object-cover"
        />
      </figure>

      <div className="card-body">
        <h2 className="card-title text-lg font-semibold">{serviceName}</h2>
        <div className="flex justify-between items-center">
          <p className="text-base font-medium text-gray-600">
            Price: <span className="text-gray-800 font-semibold">${price}</span>
          </p>
          <div className="flex justify-center items-center gap-2 text-yellow-500">
            <FaStar />
            <p className="text-sm font-medium text-gray-700">{rating}</p>
          </div>
        </div>

        <div className="card-actions  w-full mt-3">
          <Link to={`/service/${serviceId}`}>
            <button className="btn btn-outline btn-primary btn-sm">
               Details
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
