import React, { use } from "react";
import { useParams } from "react-router";
import useService from "../../Hooks/useService";
import AuthContext from "../../Context/AuthContext";
import { toast, ToastContainer } from "react-toastify";

const ServiceDetails = () => {
  const { user } = use(AuthContext);
  const { services } = useService();
  const { id } = useParams();
  //   console.log(id);
  const findService = services.find(
    (service) => service.serviceId === Number(id)
  );
  console.log(findService);

  const {
    image,
    serviceName,
    description,
    category,
    providerName,
    providerEmail,
    slotsAvailable,
    rating,
    price,
  } = findService || {};
  const handleBook = (e) => {
    e.preventDefault();
    toast.success("Service booked successfully!");
    e.target.reset();
  };

  return (
    <div className="max-w-4xl mx-auto my-12">
      <ToastContainer />
      <div className="card card-side bg-base-100 shadow-lg border border-gray-100">
        <figure className="w-1/2">
          <img
            src={image}
            alt={serviceName}
            className="h-full w-full object-cover rounded-l-xl"
          />
        </figure>

        <div className="card-body w-1/2">
          <h2 className="card-title text-2xl font-semibold text-gray-800">
            {serviceName}
          </h2>
          <p className="text-gray-600">{description}</p>

          <p className="font-medium text-gray-700">
            <span className="font-semibold">Category:</span> {category}
          </p>
          <p className="font-medium text-gray-700">
            <span className="font-semibold">Provider:</span> {providerName}
          </p>
          <p className="font-medium text-gray-700">
            <span className="font-semibold">Email:</span> {providerEmail}
          </p>
          <p className="font-medium text-gray-700">
            <span className="font-semibold">Price:</span> ${price}
          </p>
          <p className="font-medium text-gray-700">
            <span className="font-semibold">Rating:</span> ⭐ {rating}
          </p>
          <p className="font-medium text-gray-700">
            <span className="font-semibold">Available Slots:</span>{" "}
            {slotsAvailable}
          </p>

          {/* Booking Form */}
          <form onSubmit={handleBook} className="mt-4 space-y-2">
            <input
              type="text"
              name="name"
              defaultValue={user?.displayName || ""}
              placeholder="Your Name"
              className="input input-bordered w-full"
              required
            />
            <input
              type="email"
              name="email"
              defaultValue={user?.email || ""}
              placeholder="Your Email"
              className="input input-bordered w-full"
              required
            />
            <div className="card-actions justify-end">
              <button className="btn btn-primary btn-sm">Book Now</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetails;
