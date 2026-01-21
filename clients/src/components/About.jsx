import React from 'react';
import about from '../assets/about.jpg';

const About = () => {
  return (
    <div className="bg-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
        
        {/* Image */}
        <div className="md:w-1/2">
          <img 
            src={about} 
            alt="About us" 
            className="rounded-xl shadow-2xl w-full object-cover"
          />
        </div>

        {/* Text */}
        <div className="md:w-1/2 space-y-4">
          <h2 className="text-4xl font-bold text-gray-800">About Somali Car Rental</h2>
          <p className="text-gray-700 text-lg">
            Waxaan ku faaneynaa bixinta gawaarida ugu tayo sareysa ee qiimo macquul ah. 
            Adeegyadeena waxaa loogu talagalay inay ka dhigaan kirada gaadiidka mid fudud, degdeg ah, oo raaxo leh.
          </p>
          <p className="text-gray-700 text-lg">
            Haddii aad raadinayso gaari tayo leh oo ku habboon safarkaaga, waxaanu halkan u joognaa inaan ku caawinno.
          </p>
          <button className="mt-4 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-500 transition duration-300">
            Learn More
          </button>
        </div>

      </div>
    </div>
  );
};

export default About;
