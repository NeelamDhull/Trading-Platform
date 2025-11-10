const  {model} = require("mongoose");
//const passportLocalMongoose = require("passport-local-mongoose");


const {UserSchema} = require ("../schemas/UserSchema");
//UserSchema.plugin(passportLocalMongoose);

const UserModel = new model("User", UserSchema);

module.exports={UserModel};

