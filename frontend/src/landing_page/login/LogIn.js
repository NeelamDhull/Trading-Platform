
import React, { useState } from "react";
import axios from "axios";
import { useAuth } from '../../authContext.jsx';

  const LogIn = () => {
  const [email1, setEmail1] = useState("");
  const [password1,setPassword1] = useState("");
   
  const { setCurrentUser } = useAuth();
  const handleClick = async (e) => {
    e.preventDefault();
     try{
      const res = await axios.post("http://localhost:3002/LogIn",{
      email : email1,
      password : password1,
      
    },

     {withCredentials: true });
     
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("userId", res.data.userId);
    setCurrentUser(res.data.userId);
    
    if(res.data.token)
    {  
      window.location.href ='http://localhost:3001/';  
    }

  } catch (err) {
     console.error("Signup failed",err.message);
      alert("Login Failed");
  }
  
  }
    return (  
        <div className="container">
        <div className ="row mt-3">
         <h1 className="col-6 offset-5">SignIn</h1>   
         <div className ="col-6 offset-3">
             <form className='needs-validation' novalidate>
             <div className="mb-3">
            <label for="email" >E-mail</label>
            <input name="email" type="text" id="email"  className="form-control" onChange = { (e) => setEmail1(e.target.value)} value={email1}/>
             </div>
            <div className="mb-3">
            <label for="password">Password</label>
            <input name="password" type="text" id="password"  className="form-control" onChange ={ (e) => setPassword1(e.target.value)} value={password1}/>
             </div>

              <button
                     className="p-2 btn btn-primary fs-5 mb-5 " onClick={handleClick}
                     style={{ width: "40%", marginLeft:"30%" }} 
                      >
          SignIn Now
        </button>
        </form>
           </div>
       </div>
       </div>
     )

    }
export default LogIn;