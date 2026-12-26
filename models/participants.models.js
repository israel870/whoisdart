const mongoose = require('mongoose');

const participantSchema = mongoose.Schema({
name:{type:String, required:true},
email:{type:String, required:true, unique:true},
gender:{type:String, required:true},
// number:{type:Number, required:true, unique:true}
});

const participantModel = mongoose.model('participant',participantSchema);

module.exports = participantModel;