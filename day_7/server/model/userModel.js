import mongoose from "mongoose"


const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        requred:true
    },
     password:{
        type:String,
        requred:true
    },
     phone_number:{
        type:String,
        requred:true
    },
})
export default mongoose.model("Users",userSchema)
