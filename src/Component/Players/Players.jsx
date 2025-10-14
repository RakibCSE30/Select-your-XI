import { useEffect, useState } from "react";
import Player from "../Player/Player";

const Players = ({handleSelectedPlayers} ) => {
    const [players, setPlayers] = useState([]);
    useEffect(() => {
        fetch(
            "https://raw.githubusercontent.com/RakibCSE30/watch-data/refs/heads/main/Nice%20water%20bottle%20data"
        )
            .then((res) => res.json())
            .then((data) => setPlayers(data));


    }, []);
    return (
        <div className="mt-10">

            <div className="flex  items-center justify-between">
                <div className="text-2xl font-bold">
                    <p>Available Players</p>

                </div>
                <div>
                    <div className="inline-flex rounded-xl overflow-hidden border border-gray-300">
                        <button className="px-4 py-2  hover:bg-[#E7FE29] text-gray-800 font-semibold transition">
                            Available
                        </button>
                        <button className="px-4 py-2 opacity-55  hover:bg-[#E7FE29] text-gray-800 font-semibold transition border-l border-gray-300">
                            Selected
                        </button>
                    </div>

                </div>
            </div>
            <p>Players: {players.length}</p>
            <div className="grid grid-cols-3 gap-4">
                {
                    players.map((player, idx) => <Player
                        key={idx}
                        player={player}
                        handleSelectedPlayers={handleSelectedPlayers}

                    ></Player>)
                }
            </div>
        </div>
    );
};

export default Players;