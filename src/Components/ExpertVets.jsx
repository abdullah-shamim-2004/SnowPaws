// ExpertVets.jsx
import React from "react";

const ExpertVets = () => {
  const vets = [
    {
      id: 1,
      name: "Dr. Emma Snow",
      specialty: "Winter Pet Nutrition Specialist",
      photo: "https://i.ibb.co.com/2YvRkBz8/team-2-1.jpg",
    },
    {
      id: 2,
      name: "Dr. Liam Frost",
      specialty: "Canine Cold Care Expert",
      photo: "https://i.ibb.co.com/BV31fjS6/team-2-2.jpg",
    },
    {
      id: 3,
      name: "Dr. Ava Purr",
      specialty: "Feline Wellness Consultant",
      photo: "https://i.ibb.co.com/359qhnwk/team-2-3.jpg",
    },
  ];

  return (
    <section className="py-12 bg-base-100">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-primary">
          Meet Our Expert Vets
        </h2>
        <p className="text-gray-500 mt-2">
          Trusted professionals dedicated to keeping your pets healthy and happy
          🩺
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
        {vets.map((vet) => (
          <div
            key={vet.id}
            className="card bg-base-200 shadow-md hover:shadow-lg transition-all duration-200"
          >
            <figure className="px-10 pt-10">
              <img
                src={vet.photo}
                alt={vet.name}
                className="rounded-xl w-fit h-fit object-cover"
              />
            </figure>
            <div className="card-body items-center text-center">
              <h2 className="card-title">{vet.name}</h2>
              <p className="text-sm text-gray-600">{vet.specialty}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ExpertVets;
