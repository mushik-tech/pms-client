import React from 'react';

const BenefitCard = ({ title, description, image }) => {
  return (
    <div className="card w-full bg-base-100 shadow-md hover:shadow-lg transition-all p-2 rounded-2xl">
      <div className="card-body flex flex-col sm:flex-row items-start gap-4">
        <img src={image} alt={title} className="w-30 h-30 object-contain" />
        <div className="divider divider-horizontal hidden sm:flex my-0" />
        <div>
          <h3 className="card-title text-base-content text-lg mb-2">{title}</h3>
          <p className="text-sm text-base-content/70">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default BenefitCard;