import React from "react";
import { toast, ToastContainer } from "react-toastify";

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Thank you! We will contact you soon ");
    e.target.reset();
  };

  return (
    <div className="min-h-screen bg-base-200">
      <ToastContainer />

      {/* Header */}
      <div className="bg-primary text-white py-16 text-center">
        <h1 className="text-4xl font-bold">Contact SnowPaws</h1>
        <p className="mt-3 text-lg">
          We’re here to help your pets stay warm & happy
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-10">
        {/* Contact Info */}
        <div className="bg-base-100 p-8 rounded-xl shadow">
          <h2 className="text-2xl font-semibold mb-4">Get in Touch</h2>
          <p className="text-gray-500 mb-6">
            Have questions about our winter pet care services? Reach out to us!
          </p>

          <ul className="space-y-4 text-gray-700">
            <li>
              📧 <span className="font-medium">Email:</span>{" "}
              support@snowpaws.com
            </li>
            <li>
              📞 <span className="font-medium">Phone:</span> +880 1234 567890
            </li>
            <li>
              📍 <span className="font-medium">Location:</span> Dhaka,
              Bangladesh
            </li>
          </ul>
        </div>

        {/* Contact Form */}
        <div className="bg-base-100 p-8 rounded-xl shadow">
          <h2 className="text-2xl font-semibold mb-4">Send Us a Message</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label">
                <span className="label-text">Your Name</span>
              </label>
              <input
                type="text"
                required
                placeholder="Enter your name"
                className="input input-bordered w-full"
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text">Email Address</span>
              </label>
              <input
                type="email"
                required
                placeholder="Enter your email"
                className="input input-bordered w-full"
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text">Message</span>
              </label>
              <textarea
                required
                placeholder="Write your message..."
                className="textarea textarea-bordered w-full"
                rows="4"
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary w-full">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
