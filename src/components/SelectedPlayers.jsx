import React from "react";
import PlayerCard from "./PlayerCard";

const SelectedPlayers = ({ players, onRemove}) => {
  return (
    <div>
      <h3 className="text-xl font-semibold text-gray-700 mb-4">Selected Players <span className="font-bold"> ({players.length||0})</span></h3>
      {players.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {players.map((player) => (
            <PlayerCard
              key={player.id}
              player={player}
              onSelect={onRemove}
              isSelected={true}
           
            />
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-center">No players selected yet.</p>
      )}

     




    </div>

  );
};

export default SelectedPlayers;
