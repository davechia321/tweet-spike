const mongoose = require("mongoose");
require("dotenv").config();

const dbConnect = async (dbName = process.env.DBNAME) => {
    try {
        console.log("dbname: ", dbName)
        const BaseURI = "mongodb://127.0.0.1:27017/"
        await mongoose.connect(BaseURI + dbName, {
            useNewUrlParser: true,
        });
        console.log("Connected to MongoDB");
    } catch (error) {
        console.log(error);
    }
}

module.exports = dbConnect;