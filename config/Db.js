import mongoose from "mongoose";

const connectDb = async ()=>{
    try{
        const URL = process.env.MONGO_URL
        await mongoose.connect(URL)
        console.log("connected")
    }
    catch(err){
        console.log(err.message)
    }
}


export default connectDb;





