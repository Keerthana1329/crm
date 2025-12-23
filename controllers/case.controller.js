const caseModel = require("../models/case.model");

const createCase = async (req,res) => {
   try{

    const {customer_id,assigned_to,status,priority} = req.body;
    
    if(!assigned_to || !status || !priority){
        return res.status(400).json({message:"All fields are required"});
    }

    const newCase = new caseModel({customer_id,assigned_to,status,priority});
    await newCase.save();
    res.status(201).json({message:"Case created",newCase});
}catch(err){
    res.status(500).json({message:"Failed to create"});
}
}

const getCase = async (req,res) => {
    try{
        const cases = await caseModel.find();
        res.status(200).json(cases);
    }catch(err){
        res.status(500).json({message:"failed to create"})
    }
}

const updateCase = async(req,res) => {
    const{id} = req.params;
    try{
        const updateCase = await caseModel.findByIdAndUpdate(id,req.body,{new:true});
        res.status(200).json({message:"Case Updated"});
    }catch(err){
        res.status(500).json({message:"update failed"});
    }
}

module.exports = {createCase,getCase,updateCase};