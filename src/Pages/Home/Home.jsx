import React from "react";
import Banner from "../../Components/Banner";
import useService from "../../Hooks/useService";
import Loading from "../Loader/Loading";
import ServiceCard from "../../Components/ServiceCard";
import { Link } from "react-router";

const Home = () => {
  const { services, loading } = useService();
  const data = services.slice(0, 8);

  return (
    <div>
      <Banner></Banner>
      <div className="">
        <div className="text-center my-3">
          <h1 className="text-5xl font-bold mb-1.5">
            Popular Winter Care Services
          </h1>
          <p className="text-gray-700">
            Explore All Winter Care Services in service page.
          </p>
        </div>
        <div>
          {loading ? (
            <Loading></Loading>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
              {data.map((service) => (
                <ServiceCard
                  key={service.serviceId}
                  service={service}
                ></ServiceCard>
              ))}
            </div>
          )}
        </div>
        <div>
          <Link to="/service">
            <button className="btn shadow-lg border-none text-white text-xl font-bold my-15 bg-linear-to-r from-[#642fe4] to-[#7566f7] hover:scale-105 transition ease-in-out">
              Show All
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
