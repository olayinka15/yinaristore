import React from 'react';
import { Link } from 'react-router-dom';
import './Shoesection.css';
import image1 from './asset/girl-wears-fashionable-cloths-white-boots-has-bright-makeup-poses-against-urban-building-poses-making-photo-practices-breakdancing-looks-seriously.jpg';
// import image2 from './asset/pexels-shiny-diamond-3762401.jpg';
// import image3 from './asset/cosmodel3-removebg-preview.png';
// import image4 from './asset/pexels-tima-miroshnichenko-7205899.jpg';

const productCategories = [
  {label:"View  More", image: image1, path: "/bags" },
  // {label:"Grace in Every Stitch.", image:image4, path: "/cloth" },
];
// const productCategories2= [
// {label:"Grace in Every Stitch.", image: image2, path: "/cosmetics" },
//   {label:"Grace in Every Stitch.", image:image3, path: "/shoe" },
// ]


const Shoesection = () => {
  return (
    <div className="Shoes-section">
      
      <div className="Shoes-grid">
        {productCategories.map((Shoes) => (
          <Link to={Shoes.path} className="Shoes-card" key={Shoes.label}>
            <div className="myimagecon">
                <img src={Shoes.image} alt={Shoes.label} className="Shoes-image" />
                 <div className="overlay"></div>
                <p className="Shoeslabel">{Shoes.label}</p>
            </div>
            
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Shoesection;
