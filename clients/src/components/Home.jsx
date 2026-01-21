import React from 'react';
import home from '../assets/h1.jpg';

const Home = () => {
  return (
    <div className="flex flex-col md:flex-row justify-around items-center p-10 bg-gradient-to-r from-blue-500 to-indigo-600 min-h-screen text-white">
      
      {/* Text Section */}
      <div className="text-center md:text-left space-y-6 max-w-lg">
        <h1 className="text-4xl md:text-5xl font-bold">Kusoo Dhawow Somali Car Rental</h1>
        <p className="text-xl md:text-2xl">Waxaad Naga Heleeysaan Gawaari Tayo Iyo Qiimo Macquul ah</p>
        <button className="bg-yellow-400 text-black font-semibold px-6 py-3 rounded-lg shadow-lg hover:bg-yellow-300 transition duration-300">
         Rent Now
        </button>
      </div>

      {/* Image Section */}
      <div className="mt-8 md:mt-0">
        <img 
          src={home} 
          alt="Car Rental" 
          className="w-full max-w-md rounded-xl shadow-2xl border-4 border-white"
        />
      </div>

    </div>
  );
}

export default Home;
