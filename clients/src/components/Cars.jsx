import React from 'react';
import Car1 from '../assets/car_2.jpg';
import Car2 from '../assets/car_3.jpg'; // Waxaad ku dari kartaa sawiro kale
import Car3 from '../assets/car_4.jpg';

const Cars = () => {
  const cars = [
    { id: 1, name: 'Toyota Corolla', price: '$50/day', img: Car1 },
    { id: 2, name: 'Honda Civic', price: '$55/day', img: Car2 },
    { id: 3, name: 'Mercedes-Benz', price: '$120/day', img: Car3 },
  ];

  return (
    <div className="py-12 bg-gray-100">
      <h2 className="text-4xl font-bold text-center mb-10 text-gray-800">Available Cars</h2>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-4">
        {cars.map(car => (
          <div
            key={car.id}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transform transition duration-300"
          >
            <img src={car.img} alt={car.name} className="w-full h-56 object-cover"/>
            <div className="p-4">
              <h3 className="text-xl font-semibold">{car.name}</h3>
              <p className="text-gray-600 mt-2">{car.price}</p>
              <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-500 transition duration-300">
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cars;
