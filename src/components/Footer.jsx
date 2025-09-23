import React from "react";
import logo from "../assets/logo.png";
import { Facebook,UtilityPole,Twitter } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white relative">

            <div className="max-w-[1320px] w-[85%] mx-auto px-6 relative">
                <div className="bg-gradient-to-r from-yellow-600 to-indigo-400 rounded-2xl shadow-xl 
                        p-8 md:p-10 grid md:grid-cols-2 gap-6 items-center 
                        transform -translate-y-1/2 min-h-[300px]">

                    <div>
                        <h1 className="text-2xl md:text-3xl font-bold mb-3">
                            Stay Updated!
                        </h1>
                        <p className="text-gray-100 text-sm md:text-base">
                            Subscribe to our newsletter for the latest updates & offers.
                        </p>
                    </div>


                    <div className="flex flex-col sm:flex-row gap-3">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none bg-white"
                        />
                        <button className="px-6 py-3 bg-yellow-400 text-gray-800 rounded-lg hover:bg-gray-800 hover:text-white transition font-medium">
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>


            <div className=" mx-auto px-6 pt-32 pb-10">
                <div className="grid grid-cols-1  gap-10 h-[200px] ">
                    <div className="w-full flex  justify-center items-center ">
                        <img src={logo} alt="Logo" className="h-[120px] w-auto " />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

                    <div>
                        <h2 className="font-semibold text-lg mb-3">About Us</h2>
                        <p className="text-gray-400">
                            We are a passionate team dedicated to providing the best services to our customers.
                        </p>
                    </div>

                    <div>
                        <h2 className="font-semibold text-lg mb-3">Our Contact</h2>
                        <ul className="space-y-2 text-gray-400">
                            <li><a href="#"> <Facebook /></a></li>
                            <li><a href="#"> <Twitter/></a></li>
                            <li><a href="#"> <UtilityPole/></a></li>
                        </ul>
                    </div>


                    <div>
                        <h2 className="font-semibold text-lg mb-3">Our Links</h2>
                        <ul className="space-y-2 text-gray-400">
                            <li><a href="#">Home</a></li>
                            <li><a href="#">Teams</a></li>
                            <li><a href="#">Fixtures</a></li>
                            <li><a href="#">Schedules</a></li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="font-semibold text-lg mb-3">Subscribe</h2>
                        <p className="text-gray-400 mb-3">
                            Get updates on matches, news & more.
                        </p>
                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Email"
                                className="flex-1 px-3 py-2 rounded-lg bg-white text-gray-900 focus:outline-none"
                            />
                            <button className="px-4 py-2 bg-yellow-400 text-gray-800 rounded-lg hover:bg-gray-800 hover:text-white transition">
                                Go
                            </button>
                        </div>
                    </div>
                </div>
            </div>


            <div className="border-t border-gray-700 py-4 text-center text-gray-400 text-sm">
                © 2024 Your Company. All Rights Reserved.
            </div>
        </footer>
    );
};

export default Footer;
