import mongoose from 'mongoose';
const{Schema}=mongoose
const userSchema=new Schema({
    title:{
        type:String
    },
    amount:{
        type:Number
    },
    category:{
    type:String
    }

},
{
    timestamps:true
}
)
export  default mongoose.model("user",userSchema)