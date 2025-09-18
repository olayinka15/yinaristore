import React, { useState } from 'react';
import './Clothslideshow.css';

import img1 from "./asset/roundnecktanktop-removebg-preview.png"
import img2 from "./asset/blackmaxiskirt.png"
import img3 from "./asset/long_jean_skirt-removebg-preview.png"
import img4 from "./asset/crazy_boyfriend_jean-removebg-preview.png"
import img5 from "./asset/Teen_Girl_Ribbed_Sweetheart_Collar_Casual_Short_Sleeve_T-Shirt-removebg-preview.png"
import img6 from "./asset/maxiskirt-removebg-preview.png"
import img7 from "./asset/collar_neck_maxi_gown-removebg-preview.png"
import img8 from "./asset/pinksweatpant-removebg-preview.png"
import img9 from "./asset/sweatshirt-removebg-preview.png"
import img10 from "./asset/Solid_Color_Crew_Neck_Dress_Casual_Short_Sleeve_-removebg-preview.png"
import img11 from "./asset/SHEIN_Girlism_Teen_Girl_3_Piece_Set_Apricot_-removebg-preview.png"
import img12 from "./asset/cargopant-removebg-preview.png"
import img13 from "./asset/download-removebg-preview (9).png"
import img14 from "./asset/croptopandmaxiskirt.png"
import img15 from "./asset/squaretanktop-removebg-preview.png"

const clothItems = [
  { id: 1, label: "Round neck Tanktop", img: img1 },
  { id: 2, label: "Black maxi skirt", img: img2 },
  { id: 3, label: "Long Jean Skirt", img: img3 },
  { id: 4, label: "Boyfriend Jean", img: img4 },
  { id: 5, label: "Casual Short Sleeve", img: img5 },
  { id: 6, label: "Chiffon Maxiskirt", img: img6 },
  { id: 7, label: "Collar Neck Maxi Gown", img: img7 },
  { id: 8, label: "Pink Sweatpant ", img: img8 },
  { id: 9, label: "Sweat Shirt", img: img9 },
  { id: 10, label: "Black Maxi gown", img: img10 },
  { id: 11, label: "Collar Neck LONGsleeve Top", img: img11 },
  { id: 12, label: "Cargopants", img: img12 },
  { id: 13, label: "Black Boyfriend Jean", img: img13 },
  { id: 14, label: "Croptop and Maxi Skirt", img: img14 },
  { id: 15, label: "Square Tank Top", img: img15 },
];

const ClothShowcase = () => {
  const [clothIndex, setClothIndex] = useState(0);
  const visibleClothes = 3;

  const handleNext = () => {
    setClothIndex((prev) => (prev + 1) % clothItems.length);
  };

  const handlePrev = () => {
    setClothIndex((prev) => (prev - 1 + clothItems.length) % clothItems.length);
  };

  const showClothes = () => {
    const visible = [];
    for (let i = 0; i < visibleClothes; i++) {
      visible.push(clothItems[(clothIndex + i) % clothItems.length]);
    }
    return visible;
  };

  return (
    <div className="clothcontainer">
      <div className="cloth-title">
        <p>The Yinari 2025 Cloth Collection</p>
      </div>

      <div className="cloth-slider-wrap">
        <button onClick={handlePrev} className="cloth-btn left">&#10094;</button>

        <div className="cloth-slider">
          {showClothes().map((item, i) => (
            <div
              className={`cloth-item ${i === 1 ? 'focus' : ''}`}
              key={item.id}
            >
              <img className="cloth-image" src={item.img} alt={`cloth-${item.id}`} />
              <p className="cloth-name">{item.label}</p>
            </div>
          ))}
        </div>

        <button onClick={handleNext} className="cloth-btn right">&#10095;</button>
      </div>
    </div>
  );
};

export default ClothShowcase;
