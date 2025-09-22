import React from "react";
import { UserIcon, FlagIcon, TrophyIcon, FireIcon } from "@heroicons/react/24/solid";

const PlayerCard = ({ player, onSelect, isSelected }) => {
  return (
    <div className="flex flex-col bg-white shadow-xl rounded-2xl border border-gray-200 overflow-hidden hover:shadow-2xl transition duration-300 w-full">


      <div className="relative w-full h-64 rounded-2xl">
        <img
          src={player.image}
          alt={player.name}
          className="w-full h-full object-cover rounded-xl px-5 pt-5  pb-2"
        />
      </div>

      <div className="p-6 flex flex-col justify-between h-64">


        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-gray-800">
              <UserIcon className="w-5 h-5 text-blue-600" />
              <span className="font-semibold text-lg">{player.name}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <FlagIcon className="w-5 h-5 text-red-500" />
              {player.country}
            </div>
          </div>

          <div className="flex items-center gap-2 text-gray-700">
            <TrophyIcon className="w-5 h-5 text-yellow-500" />
            <span className="capitalize">{player.role}</span>
          </div>
        </div>

        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-2 text-gray-700">
            <FireIcon className="w-5 h-5 text-green-500" />
            <span>{player.battingStyle}</span>
          </div>
          <p className="font-bold text-blue-600 text-lg">
            {player.price.toLocaleString()} BDT
          </p>
        </div>


        <div className="mt-6 flex justify-end">
          <button
            onClick={() => onSelect(player)}
            className={`px-6 py-2 rounded-lg font-semibold text-gray-800 transform transition duration-300 shadow-md hover:scale-105 hover:shadow-xl ${isSelected ? "bg-white hover:bg-red-700" : "bg-white hover:bg-yellow-300 "
              }`}
          >
            {isSelected ? "Remove Player" : "Choose Player"}
          </button>
        </div>

      </div>
    </div>
  );
};

export default PlayerCard;
