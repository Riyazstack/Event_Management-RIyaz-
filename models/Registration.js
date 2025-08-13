const mongoose = require('mongoose')


const registrationSchema = new mongoose.Schema(
    {
        userId:{type:mongoose.Schema.Types.ObjectId,required: true},
        eventId:{type:mongoose.Schema.Types.ObjectId,required: true},
        registerdAt:{type:Date,required: true},

    },
    {timestamps : true}
)

module.exports = mongoose.model('Registration',registrationSchema)