import React from "react";
import { assets } from "../assets/assetss";
import { useNavigate } from "react-router-dom";

const Contact = () => {
  const navigate = useNavigate();

  return (
    <div>
      <div className="text-center text-2xl py-4 text-gray-500">
        <p>
          {" "}
          CONTACT <span className="text-gray-500 font-semibold">US</span>{" "}
        </p>
      </div>

      <div className="my-10  flex flex-col justify-center md:flex-row gap-10 md-28 text-sm">
        <img
          className="w-90 md:max-w-[360px]"
          src={assets.contact_image}
          alt=""
        />
        <div className="flex flex-col justify-center items-start gap-6">
          <p className="font-semi-bold text-lg text-gray-700">OUR OFFICE</p>
          <p className="text-gray-500">
            {" "}
            Techmasters Trainings Pvt Ltd <br />
            Near GNDEC Bidar, karnataka
          </p>
          <p className="text-gray-500">
            Tel: 084821-22441 <br />
            Email: Techmasterstraining@gmail.com
          </p>
          <p className="font-semibold text-lg text-gray-600">
            Careers at VitaPulse360
          </p>
          <p className="text-gray-500">
            Learn more about our teams and job openings.
          </p>
          <button
            onClick={() => {
              navigate("/");
              scrollTo(0, 0);
            }}
            className="border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500"
          >
            Explore Jobs
          </button>
        </div>
      </div>
    </div>
  );
};

export default Contact;
