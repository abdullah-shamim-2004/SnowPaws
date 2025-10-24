import React from "react";
import Banner from "../../Components/Banner";
import useService from "../../Hooks/useService";
import Loading from "../Loader/Loading";
import ServiceCard from "../../Components/ServiceCard";
import { Link } from "react-router";
import WinterTips from "../../Components/WinterTips";
import ExpertVets from "../../Components/ExpertVets";

const Home = () => {
  const { services, loading } = useService();
  const data = services.slice(0, 8);

  return (
    <div>
      <Banner></Banner>
      <div className="my-10">
        <div className="text-center space-y-1.5">
          <h1 className="text-4xl text-primary font-bold mb-1.5">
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
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-5">
              {data.map((service) => (
                <ServiceCard
                  key={service.serviceId}
                  service={service}
                ></ServiceCard>
              ))}
            </div>
          )}
        </div>
        <div className="flex justify-end">
          <Link to="/service">
            <button className="btn shadow-lg border-none text-white text-xl font-bold my-15 bg-primary hover:scale-105 transition ease-in-out">
              Show All
            </button>
          </Link>
        </div>
      </div>
      <ExpertVets></ExpertVets>
      <WinterTips></WinterTips>
    </div>
  );
};

export default Home;
