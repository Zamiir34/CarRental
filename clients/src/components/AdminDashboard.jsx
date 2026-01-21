import React, { useState, useContext } from 'react';
import { CarContext } from '../context/CarContext';

const AdminDashboard = () => {
  const { addCar } = useContext(CarContext);

  const [car, setCar] = useState({
    name: '',
    price: '',
    image: null,
  });

  const [preview, setPreview] = useState(null);

  const handleChange = (e) => {
    setCar({ ...car, [e.target.name]: e.target.value });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    setCar({ ...car, image: file });
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    addCar({
      id: Date.now(),
      name: car.name,
      price: car.price,
      img: preview, // image preview
    });

    setCar({ name: '', price: '', image: null });
    setPreview(null);
  };

  return (
    <div className="p-6 bg-gray-100">
      <h2 className="text-2xl font-bold mb-4">Admin – Add Car</h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          name="name"
          placeholder="Car Name"
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <input
          name="price"
          placeholder="Price"
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <input type="file" onChange={handleImage} />

        {preview && <img src={preview} className="h-40 mt-2 rounded" />}

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Add Car
        </button>
      </form>
    </div>
  );
};

export default AdminDashboard;
