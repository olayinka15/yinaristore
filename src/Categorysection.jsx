import React from 'react';
import { Link } from 'react-router-dom';
import './Categorysection.css';
import image1 from './asset/pexels-cottonbro-9168243.jpg';
// import image2 from './asset/pexels-shiny-diamond-3762401.jpg';
// import image3 from './asset/cosmodel3-removebg-preview.png';
// import image4 from './asset/pexels-tima-miroshnichenko-7205899.jpg';

const productCategories = [
  {label:"Hold Your Essence", image: image1, path: "/bags" },
  // {label:"Grace in Every Stitch.", image:image4, path: "/cloth" },
];
// const productCategories2= [
// {label:"Grace in Every Stitch.", image: image2, path: "/cosmetics" },
//   {label:"Grace in Every Stitch.", image:image3, path: "/shoe" },
// ]


const CategorySection = () => {
  return (
    <div className="category-section">
      
      <div className="category-grid">
        {productCategories.map((category) => (
          <Link to={category.path} className="category-card" key={category.label}>
            <div className="imagecon">
                <img src={category.image} alt={category.label} className="category-image" />
                 <div className="overlay"></div>
                <p className="categorylabel">{category.label}</p>
            </div>
            
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CategorySection;
