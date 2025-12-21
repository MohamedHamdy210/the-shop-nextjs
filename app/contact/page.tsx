import Banner from "@/components/Banner";
import ShopHero from "@/components/ShopHero";
import { ShopHeroMobile } from "@/components/ShopHeroMobile";
import { Clock, MapPin, Phone, ShoppingCart } from "lucide-react";
import Image from "next/image";
import React from "react";

const page = () => {
  return (
    <div className="flex flex-col gap-4">
      <ShopHero page="Contact" />
      <ShopHeroMobile page="Contact" />
      <div className="flex flex-col gap-8 justify-center items-center my-4">
        <div className="flex flex-col justify-center items-center gap-6">
          <h2 className="font-bold text-2xl md:text-3xl">
            Get In Touch With Us
          </h2>
          <p className="text-gray-400 w-1/2 text-center">
            For More Information About Our Product & Services. Please Feel Free
            To Drop Us An Email. Our Staff Always Be There To Help You Out. Do
            Not Hesitate!
          </p>
        </div>
        <div className="w-full flex justify-center gap-12">
          <div className="flex flex-col gap-5 w-1/3">
            <div className="flex gap-4 items-baseline">
              <div className="text-2xl">
                <MapPin />
              </div>
              <div>
                <h4 className="font-semibold text-xl ">Address</h4>
                <p className="text-sm md:text-base">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                </p>
              </div>
            </div>
            <div className="flex gap-4 items-baseline">
              <div className="text-2xl">
                <Phone />
              </div>
              <div>
                <h4 className="font-semibold text-xl ">Phone</h4>
                <p className="text-sm md:text-base">
                  Mobile: +123 456 7890 <br />
                  Hotline: +123 456 7890 <br />
                </p>
              </div>
            </div>
            <div className="flex gap-4 items-baseline">
              <div className="text-2xl">
                <Clock />
              </div>
              <div>
                <h4 className="font-semibold text-xl ">Working Time</h4>
                <p className="text-sm md:text-base">
                  Monday - Friday: 09:00 AM - 08:00 PM <br />
                  Saturday - Sunday: 09:00 AM - 06:00 PM <br />
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-6 w-2/5">
            <div className="flex flex-col gap-4 justify-start w-full">
              <label htmlFor="name">Your Name</label>
              <input
                type="text"
                name="name"
                id="name"
                placeholder="Enter Your Name"
                className="input
  rounded-lg px-3 py-2 "
              />
            </div>

            <div className="flex flex-col gap-2 justify-start w-full">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                name="name"
                id="email"
                placeholder="Email Address"
                className="input
  rounded-lg px-3 py-2"
              />
            </div>

            <div className="flex flex-col gap-2 justify-start w-full">
              <label htmlFor="sub">Subject</label>
              <input
                type="text"
                name="name"
                id="sub"
                placeholder="Enter Email Subject"
                className="input
  rounded-lg px-3 py-2"
              />
            </div>

            <div className="flex flex-col gap-2 justify-start w-full">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                rows={6}
                placeholder="Enter Your Message"
                className="input
  rounded-lg px-3 py-2"
              />
            </div>
            <button
              className=" cursor-pointer bg-sky-400 hover:bg-sky-500 text-white
   dark:hover:bg-sky-600
  font-medium px-4 py-2 rounded-lg"
            >
              Submit
            </button>
          </div>
        </div>
      </div>

      <div className="hidden md:block">
        <Banner />
      </div>
    </div>
  );
};

export default page;
