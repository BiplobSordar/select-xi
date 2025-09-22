import React, { useState } from "react";


import SelectedPlayers from "./SelectedPlayers";
import AvailablePlayers from "./AvailablePlayers";
import allPlayersData from "../data";
import toast from "react-hot-toast";

const Player = ({ calculate }) => {

  const [availablePlayers, setAvailablePlayers] = useState(allPlayersData);
  const [selectedPlayers, setSelectedPlayers] = useState([]);
  const [showAvailable, setShowAvailable] = useState(true);

  const handleSelect = (player) => {
    const result = calculate(player, 'ADD')
    if (result) {
      setSelectedPlayers([...selectedPlayers, player]);
      setAvailablePlayers(availablePlayers.filter((p) => p.id !== player.id));
      toast.success('Player Added')
    }


  };

  const handleRemove = (player) => {
    const result = calculate(player, 'MINUS')
    if (result) {
      setAvailablePlayers([...availablePlayers, player]);
      setSelectedPlayers(selectedPlayers.filter((p) => p.id !== player.id));
      toast.success('Player Remover')
    }

  };

  return (
    <section className="w-full mx-auto  py-12 space-y-12 mb-50">

      <div className="flex justify-end items-center mb-8">

        <div className="flex space-x-2">
          <button
            onClick={() => setShowAvailable(!showAvailable)}
            className={`px-6 py-2 rounded-lg font-medium transition ${!showAvailable
              ? "bg-white text-gray-800 hover:bg-gray-300  border-2 border-gray-400"
              : "bg-yellow-300  text-gray-800 "
              }`}
          >
            Available
          </button>
          <button
            onClick={() => setShowAvailable(!showAvailable)}
            className={`px-6 py-2 rounded-lg font-medium  transition ${!showAvailable
              ? "bg-yellow-300  text-gray-800"
              : "bg-white text-gray-800 hover:bg-gray-300 border-2 border-gray-400"
              }`}
          >
            Selected
          </button>
        </div>
      </div>

      <h2 className="text-3xl font-bold text-gray-800 text-center">
        {showAvailable ? ' Assemble Your Team ' : 'Selected Players'}
      </h2>


      {showAvailable ? <AvailablePlayers players={availablePlayers} onSelect={handleSelect} /> : <SelectedPlayers players={selectedPlayers} onRemove={handleRemove} />}


    </section>
  );
};

export default Player;
