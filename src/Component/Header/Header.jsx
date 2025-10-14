 
// import headerLogo from '../../assets/assets/logo.png'
// import { TbCoin } from "react-icons/tb";
// const Header = ({coinAdd}) => {
//     return (
//         <div className='flex justify-between items-center'>
//             <div>
//             <img src={headerLogo} alt="" />
//             </div>
//             <div className='flex
//              items-center gap-4'>
//                 <ul className='text-xl flex justify-around gap-4'>
//                     <li>Home</li>
//                     <li>Fixture</li>
//                     <li>Teams</li>
//                     <li>Schedules</li>
                    
//                 </ul>
//                 <span className='flex items-center gap-2 text-xl font-bold  p-1 rounded-xl border-1 '>
//                    {coinAdd}  Coin <TbCoin className='text-red-600 '></TbCoin> 
//                 </span>
                 
//             </div>
//         </div>
//     );
// };

// export default Header;

import headerLogo from '../../assets/assets/logo.png';
import { TbCoin } from 'react-icons/tb';

const Header = ({ coinAdd }) => {
  return (
    <div className="flex justify-between items-center py-4">
      <div>
        <img src={headerLogo} alt="Logo" className="h-12" />
      </div>
      <div className="flex items-center gap-4">
        <ul className="text-xl flex justify-around gap-4">
          <li className="hover:text-blue-500 cursor-pointer">Home</li>
          <li className="hover:text-blue-500 cursor-pointer">Fixture</li>
          <li className="hover:text-blue-500 cursor-pointer">Teams</li>
          <li className="hover:text-blue-500 cursor-pointer">Schedules</li>
        </ul>
        <span className="flex items-center gap-2 text-xl font-bold p-2 rounded-xl border border-gray-300">
          {coinAdd.toLocaleString()} Coin
          <TbCoin className="text-red-600" />
        </span>
      </div>
    </div>
  );
};

export default Header;