import React, { useState } from 'react';
import './Productslider.css';
import image1 from "./asset/new1.png"
import image2 from "./asset/bag5-removebg-preview.png"
import image3 from "./asset/new2.png"
import image4 from "./asset/bag1-removebg-preview.png"
import image5 from "./asset/bag13-removebg-preview.png"
import image6 from "./asset/bag2-removebg-preview.png"
import image7 from "./asset/diorbag2-removebg-preview.png"
import image8 from "./asset/louistravelbag-removebg-preview.png"
import image9 from "./asset/new5.png"
import image10 from "./asset/diorbag4-removebg-preview.png"
import image11 from "./asset/bag14-removebg-preview.png"
import image12 from "./asset/new3.png"
import image13 from "./asset/bag3-removebg-preview.png"
import image14 from "./asset/louiswallet-removebg-preview.png"
import image15 from "./asset/new5.png"
import image16 from "./asset/bag11-removebg-preview.png"

const products = [
  { id: 1,name:"Fendi Mini Glam Bag", img: image1 },
  { id: 2,name:"Petite Luxe Carry", img: image2 },
  { id: 3,name:"Fendi Mini Glam Bag", img: image3 },
  { id: 4,name:"Petite Luxe Carry", img: image4 },
  { id: 5,name:"Black laptop bag", img: image5 },
  { id: 6,name:"Petite Luxe Carry", img: image6 },
  { id: 7,name:"Classic Chain Flap", img: image7 },
  { id: 8,name:"Louis Vuitton Luxe Travel Bag", img: image8 },
  { id: 9,name:"Dior Luxe Carryall", img: image9 },
  { id: 10,name:"Dior Tote", img: image10 },
  { id: 11,name:"Dior Urban Flap Bag", img: image11 },
  { id: 12,name:"Fendi Mini Glam Bag", img: image12 },
  { id: 13,name:"Classic Designer Pouch", img: image13 },
  { id: 14,name:"Soft Leather Purse", img: image14 },
  { id: 15,name:"Fendi Mini Glam Bag", img: image15 },
  { id: 16,name:"MetroFlex Backpack", img: image16 },
];

const ProductSlider = () => {
  const [index, setIndex] = useState(0);
  const visibleItems = 3;

  const next = () => {
    setIndex((prevIndex) => (prevIndex + 1) % products.length);
  };

  const prev = () => {
    setIndex((prevIndex) =>
      (prevIndex - 1 + products.length) % products.length
    );
  };

  const getVisibleProducts = () => {
    const result = [];
    for (let i = 0; i < visibleItems; i++) {
      result.push(products[(index + i) % products.length]);
    }
    return result;
  };

  return (
    <div>
      <div className="heading">
        <p>Trending Now: Women's Handbags</p>
         </div>

      <div className="slider-wrapper">
        <button onClick={prev} className="nav-btn left">&#10094;</button>

        <div className="slider">
          {getVisibleProducts().map((item, i) => (
            <div
              className={`slider-item ${i === 1 ? 'active' : ''}`}
              key={item.id}
            >
              <img src={item.img} alt={`product-${item.id}`} />
              <p className="product-name">{item.name}</p>
            </div>
          ))}
        </div>

        <button onClick={next} className="nav-btn right">&#10095;</button>
      </div>
    </div>
  );
};

export default ProductSlider;
