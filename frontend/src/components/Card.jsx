import React from "react";

const Card = ({ image, name, category }) => {
  const viewPic = () => {
    window.open(image, "_blank");
  };

  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-lg transition duration-500 transform hover:scale-105 hover:shadow-[0_15px_25px_rgba(59,130,246,0.4),0_10px_10px_rgba(139,92,246,0.3)] cursor-pointer group">
      
      {/* Image */}
      <div className="relative w-full h-64 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-contain p-4 bg-gray-50 rounded-t-3xl transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="p-5 bg-white">
        <h2 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
          {name}
        </h2>
        <p className="text-sm text-gray-500 mt-1">{category}</p>

        {/* Button */}
        <button
          onClick={viewPic}
          className="mt-4 w-full py-2 rounded-xl text-white font-semibold bg-gradient-to-r from-blue-500 to-purple-600 hover:from-purple-600 hover:to-blue-500 shadow-md hover:shadow-lg transition duration-300"
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default Card;