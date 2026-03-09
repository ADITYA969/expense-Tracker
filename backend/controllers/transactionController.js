const Transaction = require("../models/Transaction");

exports.addTransaction = async (req,res)=>{

    try{

        const { type, amount, category, description } = req.body;

        const transaction = new Transaction({
            userId:req.user.id,
            type,
            amount,
            category,
            description
        });

        await transaction.save();

        res.json({
            message:"Transaction added",
            transaction
        });

    }catch(error){
        res.status(500).json({ error:error.message });
    }

};

exports.getTransactions = async (req,res)=>{

    try{

        const transactions = await Transaction.find({
            userId:req.user.id
        }).sort({ createdAt:-1 });

        res.json(transactions);

    }catch(error){
        res.status(500).json({ error:error.message });
    }

};
exports.deleteTransaction = async (req,res)=>{

    try{

        await Transaction.findByIdAndDelete(req.params.id);

        res.json({
            message:"Transaction deleted"
        });

    }catch(error){
        res.status(500).json({ error:error.message });
    }

};