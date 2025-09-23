import { useState } from "react"
import navImg from "../assets/logo.png"
import dollerIcon from "../assets/dollar.png"
import { Menu } from 'lucide-react';

export default function Navbar({balance}) {
    const [isOpen, setIsOpen] = useState(false)

    return (
     <nav className="w-full shadow-sm bg-white my-[50px]">
      <div className="max-w-[1320px] mx-auto flex items-center justify-between px-4 py-3">
   
        <div className="flex items-center">
          <img src={navImg} alt="Logo" className="w-[73px] h-[62px]" />
        </div>

       
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-gray-700 focus:outline-none"
        >
          <Menu />
        </button>

       
        <div
         className={`fixed top-0 right-0 h-full w-[40%] bg-white shadow-lg z-50 transform transition-transform duration-300 lg:static lg:h-auto lg:w-auto lg:bg-transparent lg:shadow-none lg:translate-x-0 ${
    isOpen ? "translate-x-0" : "translate-x-full"
  }`}
        >
          <ul className="flex flex-col gap-5 p-6 lg:p-0 lg:flex-row lg:items-center">
            <li className="text-gray-600 font-semibold text-[18px]">
              <a href="#">Home</a>
            </li>
           <li className="text-gray-600 font-semibold text-[18px]">
              <a href="#">Fixture</a>
            </li>
            <li className="text-gray-600 font-semibold text-[18px]">
              <a href="#">Teams</a>
            </li>
             <li className="text-gray-600 font-semibold text-[18px]">
              <a href="#">Schedules</a>
            </li>
             <li className="text-gray-600 font-semibold text-[18px]">
              <button className=" font-bold bg-white rounded-2xl px-5 py-2 shadow-xl  flex items-center gap-2 text-gray-800">
              {balance } Coin
                <img
                  src={dollerIcon}
                  alt="Dollar"
                  className="h-[24px] w-[24px]"
                />
              </button>
            </li>
          </ul>
        </div>
      </div>


      {isOpen && (
        <div
          className="fixed inset-0 bg-transparent bg-opacity-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </nav>
    );
}
