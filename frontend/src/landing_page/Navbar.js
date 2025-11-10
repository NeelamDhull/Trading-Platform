import React from 'react';
import {Link} from "react-router-dom";

function Navbar() {
    return ( 
      
     <nav class="navbar navbar-expand-lg border-bottom" style={{backgroundColor:"#fff"}} >
     <div class="container-fluid p-3" >
   
    <Link class="navbar-brand mx-3" to="/" > <img src='media\images\logo.svg' style={{width:"25%"}} alt=""/> </Link>

    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>

    <div class="collapse navbar-collapse" id="navbarNav">
      
      <form class="d-flex" role="search">
       <ul class="navbar-nav me-auto mb-2 mb-lg-0  ">
        <li class="nav-item mx-3 ">
          <Link class="nav-link active "  to="/LogIn">SignIn</Link>
        </li>
        <li class="nav-item mx-3 ">
          <Link class="nav-link active "  to="/signup">SignUp </Link>
        </li>
        <li class="nav-item mx-3 ">
          <Link class="nav-link active" to="/about">About</Link>
        </li>
        <li class="nav-item mx-3">
          <Link class="nav-link active" to="/product">Product</Link>
        </li>
    
       <li class="nav-item mx-3">
          <Link class="nav-link active" to="/pricing">Pricing</Link>
        </li>
       <li class="nav-item mx-3">
          <Link class="nav-link active" to="/support">Support</Link>
        </li>
      </ul>
      </form>
    </div>
  </div>
</nav>
    
     );
}

export default Navbar;