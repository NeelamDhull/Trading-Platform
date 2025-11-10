
import React, { useState } from "react";
import axios from "axios";
import { useAuth } from '../../authContext.jsx';
import { useNavigate } from 'react-router-dom';


const SignUp = () => {
  const [username1, setUsername1] = useState("");
  const [email1, setEmail1] = useState("");
  const [password1,setPassword1] = useState("");
  const { setCurrentUser } = useAuth();
  const navigate = useNavigate();
  
  const handleClick = async (e) => {
    e.preventDefault();
     try{
      const res = await axios.post("http://localhost:3002/SignUp",{
      username: username1,
      email: email1,
      password: password1
    },
    {withCredentials: true });
    localStorage.setItem("token",res.data.token);
    localStorage.setItem("userId", res.data.userId);
    setCurrentUser(res.data.userId);
    if(res.data.token)
    {
      navigate('../');
    }
  } catch(err){
        console.error("Signup failed",err.message);
        alert("Signup Failed");
  }

  }
    return (  
        <div className="container">
        <div className ="row mt-3">
         <h1 className="col-6 offset-5">Signup</h1>   
         <div className ="col-6 offset-3">
             <form className='needs-validation' novalidate>
            <div className="mb-3">
               
            <label for="username" >Username</label>
            <input name="username" type="text" id="username"  className="form-control" onChange={(e) => setUsername1(e.target.value)} value={username1}/>
             </div>
             <div className="mb-3">
            <label for="email" >E-mail</label>
            <input name="email" type="text" id="email"  className="form-control" onChange={(e) => setEmail1(e.target.value)} value={email1}/>
             </div>
            <div className="mb-3">
            <label for="password">Password</label>
            <input name="password" type="text" id="password"  className="form-control" onChange ={(e) => setPassword1(e.target.value)} value={password1}/>
             </div>

              <button
                     className="p-2 btn btn-primary fs-5 mb-5 " onClick={handleClick}
                     style={{ width: "40%", marginLeft:"30%" }} 
                      >
          Signup Now
        </button>
        </form>
           </div>
       </div>
       </div>
     ); 
}

export default SignUp;