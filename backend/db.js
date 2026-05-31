const mongoose = require("mongoose");

const mongoURL = process.env.MONGOURL;

const connecDB = async () => {
    try{
        const response = await mongoose.connect(mongoURL);
        
        if(response){
            console.log("mongodb is connected successfully");
        }
        else{
            console.log("mongodb is not connected successfully");
        }
    }
    catch(error){
        console.log("Internal Server Error");
    }
}

module.exports = connecDB;