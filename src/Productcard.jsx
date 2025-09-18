import React from 'react';
import { Link } from 'react-router-dom';
import './Productcard.css';

const Productcard = ({ image,name, alt, path }) => {
  return (
    <Link to={path} className="product-card">
      <img src={image} alt={alt} className="product-img" />
      <p>{name}</p>
    </Link>
  );
};

export default Productcard;
