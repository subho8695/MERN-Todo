import mongoose from "mongoose";
const todoschema = new mongoose.Schema({
    todoItem:{
        type:String,
        required:true
    },
    isActive:{
        type:Boolean,
        // default:true
    }
},{timestamps:true})

export const Todo = mongoose.model("Todo",todoschema);