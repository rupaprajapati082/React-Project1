import React from 'react'
import Home from './Pages/Home'
import Product from './Pages/Product'
import { Route,Routes } from 'react-router-dom'
import Navbar from './Layout/Navbar';

const App = () => {
  return (
      <>
       <Navbar />
        <Routes>
           <Route path="/" element={<Home />} />
           <Route path="/product" element= {<Product/>}/>
        </Routes>
      </>
  );
};

export default App;