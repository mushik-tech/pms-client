import React from 'react';

const ServiceCard = ({ service }) => {
    const {icon: Icon, title, description} = service
  return (
    <div className="bg-white shadow-md rounded-2xl p-6 border hover:bg-primary hover:scale-105 transition-all duration-300">
      <div className="text-4xl mb-4 flex justify-center">
        <Icon />
      </div>
      <h3 className="text-xl font-bold mb-2 text-center">{title}</h3>
      <p className="text-gray-500">{description}</p>
    </div>
  );
};

export default ServiceCard;