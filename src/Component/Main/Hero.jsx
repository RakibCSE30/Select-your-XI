// import heroLogo from '../../assets/assets/bg-shadow.png'
// import heroBannerLogo from '../../assets/assets/banner-main.png'
// import PropTypes from 'prop-types';
// import { ToastContainer, toast } from 'react-toastify';

// const Hero = ({ handleAddCoin }) => {
//     const notify = () => {
//         toast.success("Wow so easy!",
//         {
//             position : 'top-center', 
//         } )                                                 
//     };

//     return (
//         <div>

//             <div className='bg-black m-10 rounded-xl bg-cover h-128' style={{ backgroundImage: `url(${heroLogo})` }}>

//                  <div className="absolute mt-40 inset-0 flex flex-col items-center justify-center">
//                     <img className="mb-4" src={heroBannerLogo} alt="" />
//                     <p className="text-3xl  text-white font-bold text-center">
//                         Assemble Your Ultimate Dream 11 Cricket Team
//                     </p>
//                     <p className="my-3 opacity-40 text-white   text-center">Beyond Boundaries Beyond Limits</p>
//                     <span className="border-2 border-white px-2 py-2 rounded-xl mt-4 ">
//                         <button onClick={() => {
//                             handleAddCoin(6000000);
//                             notify();
//                         }} className="bg-[#E7FE29] p-2 rounded-xl font-bold hover:bg-amber-200">
//                             Claim Free Credit
//                         </button>

//                     </span>
//                 </div>

//             </div>

//             <div className="relative hidden shadow-xl  justify-center items-center min-h-screen">
//                 {/* Hero Image */}
//                 <img
//                     className="rounded-2xl   md:max-w-6xl w-full h-auto"
//                     src={heroLogo}
//                     alt=""
//                 />

//                 {/* Overlay Center Content */}
//                 <div className="absolute inset-0 flex flex-col items-center justify-center">
//                     <img className="mb-4" src={heroBannerLogo} alt="" />
//                     <p className="text-3xl  font-bold text-center">
//                         Assemble Your Ultimate Dream 11 Cricket Team
//                     </p>
//                     <p className="my-3 opacity-40   text-center">Beyond Boundaries Beyond Limits</p>
//                     <span className="border-2 px-2 py-2 rounded-xl mt-4 bg-white/70">
//                         <button onClick={() => handleAddCoin(6000000)} className="bg-[#E7FE29] p-2 rounded-xl font-bold hover:bg-amber-200">
//                             Claim Free Credit
//                         </button>

//                     </span>
//                 </div>
//             </div>

//         </div>




//     );
// };

// export default Hero;


// Hero.propTypes = {
//     handleAddCoin: PropTypes.func.isRequired,
// };

import heroLogo from '../../assets/assets/bg-shadow.png';
import heroBannerLogo from '../../assets/assets/banner-main.png';
import PropTypes from 'prop-types';
import { toast } from 'react-toastify';

const Hero = ({ handleAddCoin }) => {
  const notify = () => {
    toast.success('Claimed free credit!', {
      position: 'top-center',
    });
  };

  return (
    <div className="m-10 rounded-xl bg-black bg-cover h-96" style={{ backgroundImage: `url(${heroLogo})` }}>
      <div className="flex flex-col items-center justify-center h-full">
        <img className="mb-4 h-32" src={heroBannerLogo} alt="Banner" />
        <p className="text-3xl text-white font-bold text-center">
          Assemble Your Ultimate Dream 11 Cricket Team
        </p>
        <p className="my-3 opacity-40 text-white text-center">Beyond Boundaries Beyond Limits</p>
        <span className="border-2 border-white px-4 py-2 rounded-xl mt-4">
          <button
            onClick={() => {
              handleAddCoin(6000000);
              notify();
            }}
            className="bg-[#E7FE29] px-4 py-2 rounded-xl font-bold hover:bg-amber-200"
          >
            Claim Free Credit
          </button>
        </span>
      </div>
    </div>
  );
};

Hero.propTypes = {
  handleAddCoin: PropTypes.func.isRequired,
};

export default Hero;
