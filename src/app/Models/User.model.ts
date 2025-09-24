import mongoose, {Schema, Document} from "mongoose";
import { Boldonse } from "next/font/google";


interface User extends Document{
    firstName : string;
    lastName : string;
    email : string;
    password : string; 
    isVarifed : boolean;
    verifyCode : string, 
    refreshToken : string

}

const UserSchema  = new Schema<User>({
    firstName : {
        type : String ,
        required :true ,
        match : [/^[A-Za-z]+$/,"spaces and spacial charcheters are not alloed"],
        trim : true
    },
    lastName : {
        type : String ,
        required : true ,
        match : [/^[A-Za-z]+$/,"spaces and spacial charcheters are not alloed"],
        trim : true
    },
    email : {
        type : String ,
        unique : true ,
        required : true, 
        trim : true,
        lowercase : true,
        match : /^[A-Za-z0-9._%+-]+@gmail\.com$/
    },
    password : {
        type : String ,
        required : [true,"password is required"],
        minlength : 8, 
    }, 
    verifyCode : {
        type : String
    },
    refreshToken : {
        type : String
    }, 
    isVarifed : {
        type : Boolean
    }
    
},{timestamps : true})

export const User = mongoose.model("User", UserSchema);