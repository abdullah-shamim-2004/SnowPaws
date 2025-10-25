import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaEnvelope,
} from "react-icons/fa";
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-base-200 text-base-content px-2 py-4 mt-10">
      <div className="footer sm:footer-horizontal bg-neutral text-neutral-content p-10 mx-auto grid sm:grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h2 className="text-2xl font-bold text-primary mb-3">🐾 SnowPaws</h2>
          <p className="text-sm text-gray-500">
            Your trusted partner for pet care, grooming, and health — because
            every paw deserves love.
          </p>
          <div className="flex gap-4 mt-4 text-lg">
            <a href="https://www.facebook.com/" className="hover:text-primary">
              <FaFacebookF />
            </a>
            <a href="https://www.instagram.com/" className="hover:text-primary">
              <FaInstagram />
            </a>
            <a href="https://x.com/" className="hover:text-primary">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-primary">
              <FaEnvelope />
            </a>
          </div>
        </div>

        <div>
          <h6 className="footer-title text-primary">Services</h6>
          <a className="link link-hover">Pet Grooming</a>
          <a className="link link-hover">Vet Consultation</a>
          <a className="link link-hover">Pet Training</a>
          <a className="link link-hover">Nutrition Plans</a>
        </div>

        <div>
          <h6 className="footer-title text-primary">Company</h6>
          <Link to="/aboutus" className="link link-hover">
            About Us
          </Link>
          <a className="link link-hover">Contact</a>
          <a className="link link-hover">Careers</a>
          <a className="link link-hover">Blog</a>
        </div>

        <div>
          <h6 className="footer-title text-primary">Legal</h6>
          <a className="link link-hover">Terms of Use</a>
          <a className="link link-hover">Privacy Policy</a>
          <a className="link link-hover">Cookie Policy</a>
        </div>
      </div>

      <div className="border-t border-gray-300 mt-5 pt-2 text-center text-sm text-gray-500">
        © 2025 SnowPaws. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
