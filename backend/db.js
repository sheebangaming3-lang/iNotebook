const mongoose = require('mongoose');
const mongoURI = "mongodb://localhost:27017/inotebook"

const connectToMongo = async () =>{
    try {
        await mongoose.connect(mongoURI);
        console.log("connected to mongo succesfully");
    } catch (error) {
        console.log("mongo connection error:", error);
        
    }
}

module.exports = connectToMongo;