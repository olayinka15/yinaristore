import React from 'react';
import { Link } from 'react-router-dom';
import './Clothcategory.css';
import video1 from './asset/cloth.mp4';
// import video1 from './asset/pexels-tima-miroshnichenko-7205899.jpg';

const productCategories = [
//   {label:"Your Wardrobe, Reimagined.", video:video1, path: "/cloth" },
     {label:"View more",video:video1, path:"/cloth"}
];


const Clothcategory = () => {
  return (
    <div className="clothcategory-section">
        <h1>Shop Now</h1>
      <div className="clothcategory-grid">
        {productCategories.map((clothcategory) => (
          <Link to={clothcategory.path} className="clothcategory-card" key={clothcategory.label}>
            <div className="videocon">
                {/* <img src={clothcategory.video} alt={clothcategory.label} className="clothcategory-video" /> */}
                <video
                    src={clothcategory.video}
                    muted
                    autoPlay
                    loop
                    playsInline
                    className="clothcategory-video"
                    />

                 <div className="overlay"></div>
                <p className="clothcategorylabel">{clothcategory.label}</p>
            </div>
            
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Clothcategory;
