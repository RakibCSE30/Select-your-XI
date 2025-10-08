import heroLogo from '../../assets/assets/bg-shadow.png'
import heroBannerLogo from '../../assets/assets/banner-main.png'
import PropTypes from 'prop-types';

const Hero = ({ handleAddCoin }) => {
    return (
        <div className="relative shadow-xl flex justify-center items-center min-h-screen">
            {/* Hero Image */}
            <img
                className="rounded-2xl shadow-cyan-900 md:max-w-6xl w-full h-auto"
                src={heroLogo}
                alt=""
            />

            {/* Overlay Center Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <img className="mb-4" src={heroBannerLogo} alt="" />
                <p className="text-3xl  font-bold text-center">
                    Assemble Your Ultimate Dream 11 Cricket Team
                </p>
                <p className="my-3 opacity-40   text-center">Beyond Boundaries Beyond Limits</p>
                <span className="border-2 px-2 py-2 rounded-xl mt-4 bg-white/70">
                    <button onClick={() =>handleAddCoin (6000000)} className="bg-yellow-300 p-2 rounded-xl font-bold hover:bg-amber-200">
                        Claim Free Credit
                    </button>

                </span>
            </div>
        </div>



    );
};

export default Hero;


Hero.propTypes = {
    handleAddCoin: PropTypes.func.isRequired,
};
