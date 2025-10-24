import React from "react";

const WinterTips = () => {
  const tips = [
    {
      id: 1,
      title: "Keep Your Pet Warm",
      desc: "Always keep your pets indoors during cold weather. Use cozy blankets or pet sweaters.",
      icon: "🐶",
    },
    {
      id: 2,
      title: "Protect Their Paws",
      desc: "Clean and dry paws after every walk to prevent cracking from salt and ice.",
      icon: "🐾",
    },
    {
      id: 3,
      title: "Hydration is Important",
      desc: "Pets can get dehydrated even in winter, so keep their water bowl fresh and full.",
      icon: "💧",
    },
  ];

  return (
    <section className="py-12 bg-base-200">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-primary">
          Winter Care Tips for Pets
        </h2>
        <p className="text-gray-500 mt-2">
          Simple ways to keep your furry friends safe and cozy this winter ❄️
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto px-4">
        {tips.map((tip) => (
          <div
            key={tip.id}
            className="card bg-base-100 shadow-md hover:shadow-lg transition-all duration-200"
          >
            <div className="card-body text-center">
              <div className="text-5xl">{tip.icon}</div>
              <h3 className="card-title mt-3">{tip.title}</h3>
              <p className="text-gray-600">{tip.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WinterTips;
