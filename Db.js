import mongoose from 'mongoose';
const mongo_URL="mongodb+srv://soujanyaujire_db_user:Sowjanya31@cluster0.cgwys59.mongodb.net/"
const mongoConnection=()=>{
    try {
        const connection=mongoose.connect(mongo_URL)
        console.log("Database connected")
    } catch (error) {
        console.log("error in Db")
        
    }
}
export default mongoConnection;