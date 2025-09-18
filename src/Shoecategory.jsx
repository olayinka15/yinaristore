import React from 'react';
import ProductCard from './Productcard';
import shoe1 from './asset/MYTHIC_White_Satin_Platform_Block_Heel___Women_s_Heels-removebg-preview.png';
import shoe2 from './asset/Naked_Wolfe_-_Sprinter_Sneakers-removebg-preview.png';
import shoe3 from './asset/Nike_Femmes_Air_Force_1_07_Noir___Noir_-_Black___6-removebg-preview.png';
import shoe4 from './asset/Womens_Casual_Comfort_Round_Toe_Wedge_Heel_Single_Shoes_Fashion_Bow_Tie_Loafer_D-removebg-preview.png';
import shoe5 from './asset/shoe1.png';
import shoe6 from './asset/Shop_Womens_Black_Ankle_Boots___Trendy_Ankle_Boots-removebg-preview.png';
import shoe7 from './asset/shoe2.png';
import shoe8 from './asset/Pull_bear_chelsea_boots-removebg-preview.png';
import shoe9 from './asset/shoe3.png';


import './Shoecategory.css';

const ShoeCategory = () => {
  const shoes = [
    {name:"White Satin Block Heel", image: shoe1, alt: 'Stylish Sneakers', path: '/shoe' },
    {name:"Naked Wolf Sneaker", image: shoe2, alt: 'Elegant Heels', path: '/shoe' },
    {name:"Nike Femmes Airforce", image: shoe3, alt: 'Casual Loafers', path: '/shoe' },
    {name:"Wedge Heels", image: shoe4, alt: 'Casual Loafers', path: '/shoe' },
    {name:"Chunky Loafers", image: shoe5, alt: 'Casual Loafers', path: '/shoe' },
    {name:"Black boots with Heel", image: shoe6, alt: 'Casual Loafers', path: '/shoe' },
    {name:"Ballerina Shoes", image: shoe7, alt: 'Casual Loafers', path: '/shoe' },
    {name:"Pull Bear Boots", image: shoe8, alt: 'Casual Loafers', path: '/shoe' },
    {name:"Pencil Heels", image: shoe9, alt: 'Casual Loafers', path: '/shoe' },
  ];

  return (
    <div className="shoe-section">
      <div className="shoe-grid">
        {shoes.map((shoe, index) => (
          <ProductCard
            key={index}
            image={shoe.image}
            name={shoe.name}
            alt={shoe.alt}
            path={shoe.path}
          />
        ))}
      </div>
    </div>
  );
};

export default ShoeCategory;
