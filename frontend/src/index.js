import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes ,Route } from "react-router-dom";
import './index.css';
import HomePage from './landing_page/home/HomePage';
import SignUp from './landing_page/signup/SignUp';
import AboutPage from './landing_page/about/AboutPage';
import ProductPage from './landing_page/products/ProductPage';
import SupportPage from './landing_page/support/SupportPage';
import PricingPage from './landing_page/pricing/PricingPage';
import NotFound from './landing_page/NotFound';
import Navbar from './landing_page/Navbar';
import Footer from './landing_page/Footer';
import LogIn from './landing_page/login/LogIn.js';
import { AuthProvider } from './authContext.jsx';

const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(
  //<React.StrictMode>
    <AuthProvider>
    <BrowserRouter>
    <Navbar/>
   
    <Routes>
      <Route path="/" element={<HomePage/>}></Route>
      <Route path="/SignUp" element={<SignUp />}/>
      <Route path="/LogIn" element={<LogIn />}/>
      <Route path="/about" element={<AboutPage/>}/>
      <Route path="/product" element={<ProductPage/>}/>
      <Route path="/pricing" element={<PricingPage/>}/>
      <Route path="/support" element={<SupportPage/>}/>
      <Route path="/*" element={<NotFound/>}/>  
    </Routes>
    
    <Footer/>
    </BrowserRouter>
   </AuthProvider>
  // </React.StrictMode>
);


