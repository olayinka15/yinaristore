import { Route, Routes } from "react-router-dom"
import './App.css';
import HoverVideo from './Hovervideo';
import ProductSlider from './Productslider';
import Navbar from './Navbar';
import Bag from './Bag';
import Cosmetics from './Cosmetics';
import Shoe from './Shoe';
import Cloth from './Cloth';
import CategorySection from "./Categorysection";
import Clothslideshow from "./Clothslideshow";
import Clothcategory from "./Clothcategory";
import ShoeCategory from "./Shoecategory";
import Shoesection from "./Shoesection";
import Cosmeticscategory from "./Cosmeticscategory";
import Footer from "./Footer";




function App() {
  return (
    <div>
      <div>
        <HoverVideo/>
      <ProductSlider/>
      <Navbar/>
      
      </div>
      <Routes>
         <Route path="/" element={<CategorySection />} />
          <Route path="/bags" element={<Bag/>}/>
          <Route path="/cosmetics" element={<Cosmetics/>}/>
          <Route path="/shoe" element={<Shoe/>}/>
          <Route path="/cloth" element={<Cloth/>}/>
  
      </Routes>
      <Clothslideshow/>
      <Clothcategory/>
     <ShoeCategory/>
     <Shoesection/>
     <Cosmeticscategory/>
     <Footer/>
     
     


    </div>
  );
}

export default App;
