import React from "react";
import PlayerCard from "./PlayerCard";

const AvailablePlayers = ({ players, onSelect}) => {
  return (
    <div>
      <h3 className="text-xl w-full font-semibold text-gray-700 mb-4">Available Players <span className="font-bold"> ({players.length||0})</span></h3>
      {players.length > 0 ? (
        <div className="w-full  grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {players.map((player) => (
            <PlayerCard
              key={player.id}
              player={player}
              onSelect={onSelect}
              isSelected={false}
             
            />
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-center">No available players left.</p>
      )}
    </div>
  );
};

export default AvailablePlayers;
