
import footerLugo from '../../assets/assets/logo-footer.png'
const Footer = () => {
    return (
        // <div>


        //     <div className=" absolute  border-2 border-slate-100 p-4 rounded-xl md:max-w-[900px] md:mx-auto ">
        //         <div className="bg-gradient-to-r from-blue-100 to-yellow-300 p-2 rounded-xl p-10 flex justify-center items-center">
        //             <form className="text-center p-8 rounded-2xl ">
        //                 <h6 className="font-bold mb-2 text-xl text-black">
        //                     Subscribe to our Newsletter
        //                 </h6>
        //                 <fieldset>
        //                     <label className="block text-sm text-gray-700 mb-4">
        //                         Get the latest updates and news right in your inbox!
        //                     </label>

        //                     <div className="flex items-center justify-center gap-3">
        //                         <div className="flex rounded-xl overflow-hidden border border-gray-300 w-[350px] bg-white text-black">
        //                             <input
        //                                 type="email"
        //                                 placeholder="Enter your email"
        //                                 className="flex-1 px-4 py-3 focus:outline-none text-sm"
        //                             />
        //                         </div>

        //                         <button className="bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-400 text-black font-bold px-6 py-3 rounded-xl hover:opacity-90 transition">
        //                             Subscribe
        //                         </button>
        //                     </div>
        //                 </fieldset>
        //             </form>
        //         </div>
        //     </div>


        //     <div className="bg-black  relative  text-white rounded-xl mt-40">
        //         <img src={footerLugo} alt="" width={100} className='mx-auto my-6 pt-50 ' />
        //         <footer className=" ">
        //             <div className="grid grid-cols-3   sm:footer-horizontal   p-10">
        //                 <nav>
        //                     <h6 className="font-bold ">About Us</h6>
        //                     <p className="opacity-50 mt-3">We are a passionate team <br />
        //                         dedicated   to providing the best <br />
        //                         services to our customers.</p>
        //                 </nav>
        //                 <nav>
        //                     <h6 className=" font-bold mb-3">Quick Link</h6>
        //                     <ul className="mt-0 opacity-50" >
        //                         <li><a className="l er">Home </a>
        //                         </li>
        //                         <li><a className="l er">Service</a></li>
        //                         <li><a className="l er">About</a></li>
        //                         <li><a href="">Contact</a></li>
        //                     </ul>
        //                 </nav>
        //                 <form className=" ">
        //                     <h6 className=" font-bold ">Subscriber</h6>
        //                     <fieldset className="w-80">
        //                         <label>Enter your email address</label>
        //                         <div className="flex mt-3 rounded-full overflow-hidden border     border-gray-300 w-[350px] bg-white text-black">
        //                             <input
        //                                 type="text"
        //                                 placeholder="Enter your email"
        //                                 className="flex-1 px-4 py-2 focus:outline-none"
        //                             />
        //                             <button className="bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-400 text-black font-semibold px-6">
        //                                 Subscribe
        //                             </button>
        //                         </div>

        //                     </fieldset>
        //                 </form>
        //             </div>

        //             <div className="opacity-50">
        //                 <hr />
        //             </div>
        //             <p className=" mt-5 mb-5 pb-4 text-center opacity-50">@2024 Your Company All Rights Reserved.</p>
        //         </footer>
        //     </div>





        // </div>

        <div className="relative  ">

            {/* ✅ Subscribe Box */}
            <div className="absolute   left-1/2 -translate-x-1/2 -top-40 border-2 border-slate-100 bg-white p-4 rounded-xl w-[90%] md:max-w-[900px] shadow-lg">
                <div className="bg-gradient-to-r from-blue-100 to-yellow-300 p-10 rounded-xl flex justify-center items-center">
                    <form className="text-center">
                        <h6 className="font-bold mb-2 pt-15 text-xl text-black">
                            Subscribe to our Newsletter
                        </h6>
                        <fieldset>
                            <label className="block text-sm text-gray-700 mb-4">
                                Get the latest updates and news right in your inbox!
                            </label>

                            <div className="flex pb-10 flex-col sm:flex-row items-center justify-center gap-3">
                                <div className="flex rounded-xl overflow-hidden border border-gray-300 w-full sm:w-[350px] bg-white text-black">
                                    <input
                                        type="email"
                                        placeholder="Enter your email"
                                        className="flex-1 px-4 py-3 focus:outline-none text-sm"
                                    />
                                </div>

                                <button className="bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-400 text-black font-bold px-6 py-3 rounded-xl hover:opacity-90 transition w-full sm:w-auto ">
                                    Subscribe
                                </button>
                            </div>
                        </fieldset>
                    </form>
                </div>
            </div>

            {/* ✅ Footer Section */}
            <div className="bg-black text-white rounded-t-2xl pt-40 pb-10 mt-40">
                {/* ✅ Centered Logo */}
                <img
                    src={footerLugo}
                    alt="Footer Logo"
                    width={100}
                    className="mx-auto my-6"
                />

                <footer>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-10 text-center md:text-left">
                        {/* About Section */}
                        <nav>
                            <h6 className="font-bold mb-3">About Us</h6>
                            <p className="opacity-50">
                                We are a passionate team dedicated to providing the best
                                services to our customers.
                            </p>
                        </nav>

                        {/* Quick Links */}
                        <nav>
                            <h6 className="font-bold mb-3">Quick Links</h6>
                            <ul className="opacity-50 space-y-1">
                                <li><a href="#">Home</a></li>
                                <li><a href="#">Service</a></li>
                                <li><a href="#">About</a></li>
                                <li><a href="#">Contact</a></li>
                            </ul>
                        </nav>

                        {/* Subscribe Again */}
                        <form>
                            <h6 className="font-bold mb-2">Subscriber</h6>
                            <fieldset>
                                <label className="block text-sm opacity-70 mb-2">
                                    Enter your email address
                                </label>
                                <div className="flex rounded-full overflow-hidden border border-gray-300 bg-white text-black">
                                    <input
                                        type="email"
                                        placeholder="Enter your email"
                                        className="flex-1 px-4 py-2 focus:outline-none"
                                    />
                                    <button className="bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-400 text-black font-semibold px-6">
                                        Subscribe
                                    </button>
                                </div>
                            </fieldset>
                        </form>
                    </div>

                    <div className="opacity-50">
                        <hr />
                    </div>

                    <p className="mt-5 mb-5 pb-4 text-center opacity-50">
                        ©2024 Your Company. All Rights Reserved.
                    </p>
                </footer>
            </div>
        </div>



    );
};

export default Footer;