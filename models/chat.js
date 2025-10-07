const mongoose=require("mongoose");

const chatSchema=new mongoose.Schema({
    from:{
       type:String,
        required:true,
    },
    to:{
        type:String,
        required:true,
    },
    msg:{
        type:String,
        maxlength:200, // Increased maxlength to 200
    },
    created_at:{
        type:Date,
        required:true,
    },
    image:{
        type:String,
    }
});

const Chat=mongoose.model("Chat",chatSchema);

module.exports=Chat;