const Bus = require('../models/buses');
const {Op} = require("sequelize");

const addBus = async (req,res)=>{
    try{
        const bus = await Bus.create(req.body);
        res.status(201).json({message:"bus added sucessfully", bus});

    }
    catch(error){
        res.status(500).json({message : error.message});
    }
}

const getAvailableBuses= async (req,res)=>{try{
    const seat = Number(req.params.seats);
    const buses = await Bus.findAll({
        where:{
        availableSeats:{
            [Op.gt]:seat
        }}
    });
}
 catch(error){
        res.status(500).json({message : error.message});
    }
}
module.exports = {addBus,getAvailableBuses};