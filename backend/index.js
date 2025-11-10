     require('dotenv').config();
const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require ("body-parser");
const cors = require("cors");
const PORT = process.env.PORT || 3002;
const url = process.env.MONGOURL;
const app = express();
const {PositionModel}= require ("./model/PositionModel");
const {HoldingModel}= require ("./model/HoldingModel");
const {OrderModel}= require ("./model/OrderModel");
const {UserModel} = require("./model/UserModel");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

app.use(cors({ origin: ['http://localhost:3000','http://localhost:3001'] , credentials: true }));

app.use(bodyParser.json());

main().then(() =>{
    console.log("Connected Db");
}).catch((err) => {
    console.log("Error");
});

async function main() {
    await mongoose.connect(url);
}



app.get('/allHoldings', async(req , res) => {
 let allHoldings = await HoldingModel.find({});
 res.json(allHoldings);

})

app.get('/allPositions', async(req , res) => {
 let allPositions = await PositionModel.find({});
 res.json(allPositions);

})

app.get('/allOrders', async(req , res) => {
    let allOrders = await OrderModel.find({});
    res.json(allOrders);
})



app.post("/newOrder", async (req , res) => {
    
    let newOrder = new OrderModel({
     name : req.body.name,
     qty : req.body.qty,
     price : req.body.price,
     mode : req.body.mode,
    });
    newOrder.save();
    res.send("Saved order");
})


app.post("/OrderUpdate", async(req ,res) => {
   let newOrder = new OrderModel({
     name : req.body.name,
     qty : req.body.qty,
     price : req.body.price,
     mode : req.body.mode,
    });
    newOrder.save();
    res.send("Saved order");
 
});


app.post("/SignUp", async(req , res) => {
    const { username , email, password } = req.body;
    try{
         const user = await UserModel.findOne({username});
         if(user) {
            return res.status(400).json( {message: "User already exist"});

         }
         const salt = await bcrypt.genSalt(10);
         const hashedPassword = await bcrypt.hash(password , salt);

         const newUser = new UserModel({
            username : username,
            password: hashedPassword,
            email : email,
           
         });

        
         const result =  await newUser.save();
         //const result = UserModel.insertOne(newUser);
         const token = jwt.sign({id: result.inserId},process.env.SECRET_KEY,{expiresIn:"1h"});
         res.json({ token , userId: result.insertId});
    
         }catch(err) {
        console.error("Error during signup:" , err.message);
        res.status(500).send("Server error");
    }
    
});

app.post("/LogIn", async( req,res) => {
    const {email,password } = req.body;
     try{
         const user = await UserModel.findOne({ email });
         if( !user ) {

            return res.status(400).json({message: "Invalid Credentials"});
            }

          const isMatch = await bcrypt.compare(password, user.password);
          if( !isMatch ){

            return res.status(400).json({ message: "Invalid Credentials 2"})
          }
          const token = jwt.sign({id: user._id}, process.env.SECRET_KEY, {expiresIn:"1h"});
          res.json({ token,userId: user._id });

          } catch(err){
            console.error("Error during login:", err.message);
            res.status(500).send("server error!");
          }
});

app.listen(PORT,() =>
{
    console.log (`Server started, ${ PORT }`);
});
    






// app.get('/addPositions', async(req ,res) => {
//  let tempPositions = [

//       {
//     product: "CNC",
//     name: "EVEREADY",
//     qty: 2,
//     avg: 316.27,
//     price: 312.35,
//     net: "+0.58%",
//     day: "-1.24%",
//     isLoss: true,
//   },
//   {
//     product: "CNC",
//     name: "JUBLFOOD",
//     qty: 1,
//     avg: 3124.75,
//     price: 3082.65,
//     net: "+10.04%",
//     day: "-1.35%",
//     isLoss: true,
//   },
// ];

//  for( let position of tempPositions)
//  {
//     let newHoldings = new PositionModel({
//     product: position.product,
//     name:  position.name,
//     qty:  position.qty,
//     avg:  position.avg,
//     price:  position.price,
//     net:  position.net,
//     day:  position.day,
//     isLoss: position.isLOss,
//     });
//     newHoldings.save();
//  }
//  res.send("Done");
// });





