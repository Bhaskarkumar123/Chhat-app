import mongoose from "mongoose";


const dbConnect = async()=>{
    try{
        const connectionString = process.env.MONGODB_CONNECT || 'mongodb://localhost:27017/chhatapp';
        await mongoose.connect(connectionString, {
            retryWrites: true,
            w: 'majority'
        });
        console.log("DB connected succesfuly")
    }
    catch(error){
        console.error(error);
    }
}

export default dbConnect
