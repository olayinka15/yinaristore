import React from 'react';
import ProductCard from './Productcard';
import cosmetic1 from './asset/makeup1 (1).png';
import cosmetic2 from './asset/makeup1 (2).png';
import cosmetic3 from './asset/makeup1 (4).png';
import './CosmeticsCategory.css';

const Cosmeticscategory = () => {
  const cosmetics = [
    {name:"Cosmetic Bag", image: cosmetic1, path: '/cosmetic' },
    {name:"Powder Mockup", image: cosmetic2, path: '/cosmetic' },
    {name:"Cosmetics Product Bottles", image: cosmetic3, path: '/cosmetic' },

  ];

  return (
    <div className="cosmetic-section">
        <h1>Cosmetics</h1>
      <div className="shoe-grid">
        {cosmetics.map((cosmetic, index) => (
          <ProductCard
            key={index}
            image={cosmetic.image}
            name={cosmetic.name}
            alt={cosmetic.alt}
            path={cosmetic.path}
          />
        ))}
      </div>
    </div>
  );
};

export default Cosmeticscategory;
