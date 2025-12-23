const mongoose = require("mongoose");

const dbConnection = async () => {
    try{
        await mongoose.connect(process.env.dbport);
        console.log("Database Connected");
    }catch(err){
        console.log("Database Connection Failed");
    }
};

module.exports = dbConnection;