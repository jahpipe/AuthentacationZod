import mongoose from "mongoose";


const dbConfig = async () =>{
    try{
        const mongose_URL = process.env.MONGO_URL || "mongose fall back";
        await mongoose.connect(mongose_URL);
        console.log("conncted succesfully to DB:")
    }catch(error){
        console.warn("Server error", error);
        process.exit(1);
    }
}

export default dbConfig;