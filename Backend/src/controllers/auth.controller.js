import { generateToken } from "../lib/utils.js";
import User from "../models/user.model.js";
import bcrypt, { genSalt } from "bcryptjs"
export const signup = async (req,res)=>{   // user Signup 
    const {fullName, email, password} = req.body // Destructuing the data 
    try{
     if (password.length <6){
        return res.status(400).jsoc({message :"Password must be at least 6 Characters"})
     }   
     const user = await User.findOne({email})
     if(email) return res.status(400).json({message :"Email already exists"});
     const salt = await bcrypt.genSalt(10);
     const hashedPassword = await bcrypt.hash(password,salt)

     const newUser  = new User({
        fullName : fullName,
        email : email,
        password : hashedPassword
     })

     if(newUser){
        generateToken(newUser._id,res);
        await newUser.save();
        res.status(201).json({_id:newUser._id,
            fullName : newUser.fullName,
            email: newUser.email,
            profilePic : newUser.profilePic,
        })

     } else{
        res.send(400).json({message : "Invalid User Data"})
     }

    } catch(error){ console.log("Error in signup contorller", error.message)
        res.status(500).json({message : "Internal server Error"})

    }
    }

export const login = (req,res)=>{
    res.send("login route");
};

export const logout = (req,res)=>{
    res.send("logout route");
};
