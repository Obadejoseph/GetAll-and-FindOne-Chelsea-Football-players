const mongoose = require('mongoose');
const {DataTypes} = require('sequelize');

const teamData = new mongoose.Schema({
    playerName:{
        type:String,
        unique: true,
        require:true,

    },

    position:{
        type:String,
        require:true
    },
    playerNumber:{
        type: Number,
        require:true
    },
    country:{
        type:String,
        require:true
    },
    age:{
        type:Number,
        require:true
    }




},{timestamps:true})

const formationData = mongoose.model("data",teamData)

module.exports = formationData