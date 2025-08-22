const mongoose = require("mongoose")

function connectDB (){
    mongoose.connect(process.env.MONGOOSE_URI)
    .then(()=>{
        console.log("database connected")
    }).catch(err =>{
        console.log("database connection failed", err)
    })
}

module.exports = connectDB