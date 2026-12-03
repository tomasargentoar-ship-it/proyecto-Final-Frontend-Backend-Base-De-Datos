import mongoose from "mongoose";

mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/apiConNode.jsMongoDB")

export const Connection = async () => {

    try{

        await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/apiConNode.jsMongoDB")
        
        console.log("Connected to MongoDB");
        
    }

    catch(error){

        console.error("Error connecting to MongoDB:", error);

    }
}