import React from 'react'
import heroImg from "../assets/banner-main.png"

import bg from "../assets/bg-shadow.png"



const Hero = () => {
    return (
        <section className="w-full bg-cover bg-center py-12 rounded-xl my-[50px]"
        
            style={{ backgroundImage: `url(${bg})` }}>
            <div className="max-w-[1320px]  mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center align-center">
                <div className=" flex flex-col md:flex-row   justify-center">
                    <img
                        src={heroImg}
                        alt="Hero"
                        className="w-full max-w-[500px] h-auto object-cover rounded-xl shadow-lg"
                    />
                </div>
                <div className="text-center lg:text-left space-y-6">
                    <h1 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900">
                        Assemble Your Ultimate Dream 11 Cricket Team
                    </h1>
                    <p className="text-gray-600 text-lg max-w-[500px] mx-auto lg:mx-0">
                        Beyond Boundaries Beyond Limits
                    </p>
                    <button className=" bg-yellow-400 text-gray-800  font-semibold hover:bg-gray-800 hover:text-white transition px-6 py-3 text-lg rounded-lg">
                        Claim Free Credit
                    </button>
                </div>



            </div>
        </section>
    )
}

export default Hero