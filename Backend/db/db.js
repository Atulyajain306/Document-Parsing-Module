import mongoose from "mongoose"
const dbconnection=()=>{
   mongoose
   .connect(process.env.MongoDB_URI)
   .then(()=>{console.log("MongoDB Connnected")}) 
   .catch(err => console.log(err.message));  
}

export default dbconnection