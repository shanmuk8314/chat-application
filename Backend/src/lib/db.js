// This file is used to connect to the database.

import mongoose from 'mongoose'

export const connectDB = async () =>{
    try{
        const connectMongoose = await mongoose.connect(process.env.MONGODB_URI);
        console.log(`The database is connected at ${connectMongoose.connect.host}`)
    }
    catch(error){
        console.log(`MongoDB conncetion error: ${error}`)
        process.exit(1);

    }
}