const mongoose=require("mongoose");
const Transcript=new mongoose.Schema({
   transcript:{
    type:String,
    required:true
   }
});
const Transcripts=mongoose.model("Transcripts",Transcript);
module.exports = Transcripts;