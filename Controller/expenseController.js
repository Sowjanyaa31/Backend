import Expense from "../models/Expense.js";
export const createExpense=async(req,res)=>{
    try{
        const {title,amount,category}=req.body;
        const newExpense=await Expense.create({
            title:title,
            amount:amount,
            category:category
        })
        res.json({
            message:"data inserted successfully",
            success:true
        })

    }catch(error){
        res.json({
            message:error,
            success:false
        })

    }
}
export const displayData=async(req,res)=>{
    try {
        const Expensedata=await Expense.find();
        res.json({
            message:"hurry i got data",
            success:true,
            data:Expensedata
        })
    } catch (error) {
        res.json({
            message:"yeah i have error",
            success:false
            
        })
        
    }
}
export const singleView=async(req,res)=>{
    try {
        const id=req.params.id;
        const user=await Expense.findById(id);
        res.json({
            success:true,
            message:"I got data",
            data:user
        }
    )
    } catch (error) {
        console.log(error)
        res.json({
            success:false,
            message:"I got error"
             })
}
}
export const deleteData=async(req,res)=>{
    try {
        const id=req.params.id;
        const deleteData=await Expense.findByIdAndDelete(id);
        res.json({
            success:true,
            message:"Data deleted",
        })
    } catch (error) {
         console.log(error)
     res.json({
            success:false,
            message:"Data not deleted"
        
        })
}
}
export const updateData=async(req,res)=>{
    try {
        const id=req.params.id;
        const {title,amount,category}=req.body;
        const newData=await Expense.findByIdAndUpdate(id,req.body,{new:true});
        res.json({
            success:true,
            message:"data updated",
            data:newData
        })
        
    } catch (error) {
        res.json({
            success:false,
            message:error
        })
        
    }
}