 
import headerLogo from '../../assets/assets/logo.png'
import { TbCoin } from "react-icons/tb";
const Header = ({coinAdd}) => {
    return (
        <div className='flex justify-between items-center'>
            <div>
            <img src={headerLogo} alt="" />
            </div>
            <div className='flex
             items-center gap-4'>
                <ul className='text-xl flex justify-around gap-4'>
                    <li>Home</li>
                    <li>Fixture</li>
                    <li>Teams</li>
                    <li>Schedules</li>
                    
                </ul>
                <span className='flex items-center gap-2 text-xl font-bold  p-1 rounded-xl border-1 '>
                   {coinAdd}  Coin <TbCoin className='text-red-600 '></TbCoin> 
                </span>
                 
            </div>
        </div>
    );
};

export default Header;