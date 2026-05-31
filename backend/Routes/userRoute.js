const express = require("express");
const router = express.Router();
const User = require("../models/userSchema");
const bcrypt = require("bcrypt");

router.post("/signup", async (req, res) => {
    try{
        const {name, email, password} = req.body;

        if(!name || !email || !password){
            return res.status(400).json({msg: "All fields are required"});
        }

        const user = await User.findOne({email});

        if(user){
            return res.status(400).json({msg: "User already exist"});
        }

        const hashPass = await bcrypt.hash(password, 10);

        const newUser = new User({
            name,
            email,
            password: hashPass
        })

        await newUser.save();

        return res.status(200).json({msg: "User is successfully saved", newUser });
    }
    catch(error){
        console.log(error);
        return res.status(500).json({msg: "Internal server error"})
    }
})

module.exports = router