// import {  FaUser } from "react-icons/fa";
 

// import { CiFlag1 } from "react-icons/ci";
 
 

// const Player = ({ player, handleSelectedPlayers }) => {
//     const { name, pic, country, category, price,batting_style } = player;


//     // const [selectedPlayer,setSelectedPlayer]  = useState([])
//     return (
//         <div className="border p-3 rounded mb-3  items-center gap-4">
//             {/* <img src={pic} alt={name} width={48} height={48} className="rounded-full" /> */}
//             <div className="">
//                 <img src={pic} alt={name} className="w-full h-120 object-cover object-center rounded-xl mb-5" />
//                 <p className=" inline-flex items-center gap-2"><FaUser></FaUser><span className="font-bold text-xl"> </span> {name}</p>
//                 <br />
//                 <div className="grid grid-cols-2 justify-between items-center">
//                     <p className="inline-flex opacity-50 items-center gap-2"><CiFlag1></CiFlag1><strong></strong> {country}</p>
//                     <p className="bg-slate-100 p-1 rounded-xl"> {category}</p>
//                 </div>
//                 <div className="my-5">
//                     <hr />
//                 </div>
//                 <p className="font-bold">Rating </p>
//                 <div className="grid grid-cols-2 items-center justify-between">
//                     <p className="font-bold">Left-Hand-Bat</p>
//                     <p>{batting_style}</p>
//                 </div>
//                 {/* price and button */}
//                 <div className="flex gap-20 items-center">
//                     <p><strong>Price:</strong> ${price}</p>
//                     <button onClick={() => handleSelectedPlayers(player)} className=" rounded-[10px] border-1 p-1 border-fuchsia-100 hover:bg-amber-200 ">Choose Player</button>
                     
                     
//                 </div>
//             </div>

//             {

//             }


//         </div>
//     );
// };

// export default Player;
import { FaUser } from 'react-icons/fa';
import { CiFlag1 } from 'react-icons/ci';

const Player = ({ player, handleSelectedPlayers }) => {
  const { name, pic, country, category, price, batting_style } = player;

  return (
    <div className="border p-4 rounded-lg mb-4">
      <img
        src={pic}
        alt={name}
        className="w-full h-60 object-cover object-center rounded-xl mb-5"
      />
      <p className="inline-flex items-center gap-2">
        <FaUser />
        <span className="font-bold text-xl">{name}</span>
      </p>
      <div className="grid grid-cols-2 justify-between items-center mt-2">
        <p className="inline-flex opacity-50 items-center gap-2">
          <CiFlag1 />
          {country}
        </p>
        <p className="bg-slate-100 p-1 rounded-xl text-center">{category}</p>
      </div>
      <div className="my-5">
        <hr />
      </div>
      <p className="font-bold">Rating</p>
      <div className="grid grid-cols-2 items-center justify-between">
        <p className="font-bold">Batting Style</p>
        <p>{batting_style}</p>
      </div>
      <div className="flex justify-between items-center mt-4">
        <p>
          <strong>Price:</strong> ${price.toLocaleString()}
        </p>
        <button
          onClick={() => handleSelectedPlayers(player)}
          className="rounded-lg border border-fuchsia-100 px-4 py-2 hover:bg-amber-200"
        >
          Choose Player
        </button>
      </div>
    </div>
  );
};

export default Player;