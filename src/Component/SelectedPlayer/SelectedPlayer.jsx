 

// // const SelectedPlayer = ({coinAdd, selectedPlayers}) => {
// //     console.log(selectedPlayers);
    
// //     return (
// //         <div>
// //             <p>Coin : {coinAdd}</p>
// //             <p>Name{selectedPlayers.name}</p>
// //         </div>
// //     );
// // };

// // export default SelectedPlayer;
// import { FaUser } from 'react-icons/fa';
// import { CiFlag1 } from 'react-icons/ci';

// const SelectedPlayer = ({ coinAdd, selectedPlayers }) => {
//   return (
//     <div className="mt-10">
//       <h2 className="text-2xl font-bold">Selected Players ({selectedPlayers.length})</h2>
//       <p className="text-xl font-semibold">Remaining Coins: {coinAdd}</p>
//       <div className="grid grid-cols-3 gap-4 mt-4">
//         {selectedPlayers.length > 0 ? (
//           selectedPlayers.map((player, idx) => (
//             <div key={idx} className="border p-3 rounded mb-3 items-center gap-4">
//               <img
//                 src={player.pic}
//                 alt={player.name}
//                 className="w-full h-60 object-cover object-center rounded-xl mb-5"
//               />
//               <p className="inline-flex items-center gap-2">
//                 <FaUser />
//                 <span className="font-bold text-xl">{player.name}</span>
//               </p>
//               <div className="grid grid-cols-2 justify-between items-center">
//                 <p className="inline-flex opacity-50 items-center gap-2">
//                   <CiFlag1 />
//                   {player.country}
//                 </p>
//                 <p className="bg-slate-100 p-1 rounded-xl">{player.category}</p>
//               </div>
//               <p>
//                 <strong>Price:</strong> ${player.price}
//               </p>
//             </div>
//           ))
//         ) : (
//           <p>No players selected yet.</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default SelectedPlayer;
// import { FaUser } from 'react-icons/fa';
// import { CiFlag1 } from 'react-icons/ci';

// const SelectedPlayer = ({ coinAdd, selectedPlayers }) => {
//   return (
//     <div className="mt-10">
//       <h2 className="text-2xl font-bold">Selected Players ({selectedPlayers.length})</h2>
//       <p className="text-xl font-semibold mt-2">Remaining Coins: {coinAdd.toLocaleString()}</p>
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
//         {selectedPlayers.length > 0 ? (
//           selectedPlayers.map((player, idx) => (
//             <div key={idx} className="border p-4 rounded-lg mb-4">
//               <img
//                 src={player.pic}
//                 alt={player.name}
//                 className="w-full h-60 object-cover object-center rounded-xl mb-5"
//               />
//               <p className="inline-flex items-center gap-2">
//                 <FaUser />
//                 <span className="font-bold text-xl">{player.name}</span>
//               </p>
//               <div className="grid grid-cols-2 justify-between items-center mt-2">
//                 <p className="inline-flex opacity-50 items-center gap-2">
//                   <CiFlag1 />
//                   {player.country}
//                 </p>
//                 <p className="bg-slate-100 p-1 rounded-xl text-center">{player.category}</p>
//               </div>
//               <p className="mt-2">
//                 <strong>Price:</strong> ${player.price.toLocaleString()}
//               </p>
//             </div>
//           ))
//         ) : (
//           <p className="text-gray-500">No players selected yet.</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default SelectedPlayer;

import { FaUser } from 'react-icons/fa';
import { CiFlag1 } from 'react-icons/ci';

const SelectedPlayer = ({ coinAdd, selectedPlayers, handleDeletePlayer }) => {
  return (
    <div className="mt-10">
      <h2 className="text-2xl font-bold">Selected Players ({selectedPlayers.length})</h2>
      <p className="text-xl font-semibold mt-2">Remaining Coins: {coinAdd.toLocaleString()}</p>
      <div className="grid   grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        {selectedPlayers.length > 0 ? (
          selectedPlayers.map((player, idx) => (
            <div key={idx} className="border p-4 rounded-lg mb-4">
              <img
                src={player.pic}
                alt={player.name}
                className="w-full h-60 object-cover object-center rounded-xl mb-5"
              />
              <p className="inline-flex items-center gap-2">
                <FaUser />
                <span className="font-bold text-xl">{player.name}</span>
              </p>
              <div className="grid grid-cols-2 justify-between items-center mt-2">
                <p className="inline-flex opacity-50 items-center gap-2">
                  <CiFlag1 />
                  {player.country}
                </p>
                <p className="bg-slate-100 p-1 rounded-xl text-center">{player.category}</p>
              </div>
              <p className="mt-2">
                <strong>Price:</strong> ${player.price.toLocaleString()}
              </p>
              <button
                onClick={() => handleDeletePlayer(player)}
                className="mt-4 rounded-lg border border-red-500 px-4 py-2 text-red-500 hover:bg-red-100"
              >
                Delete Player
              </button>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No players selected yet.</p>
        )}
      </div>
    </div>
  );
};

export default SelectedPlayer;