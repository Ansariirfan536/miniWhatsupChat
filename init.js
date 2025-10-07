const mongoose=require("mongoose");
const Chat=require("./models/chat.js");


main()
.then((res)=>{
    console.log("connection sucessfuly");
   
})
.catch((err) => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

let allChats=[
    {
        from:"irfan",
        to:"kamil",
        msg:"send me your location",
        created_at:new Date()
    },
    {
        from:"Irfan",
        to:"Aliya",
        msg:"I know you like me",
        created_at:new Date()
    },
    {
        from:"Satyam",
        to:"Anchal",
        msg:"You telling a lie",
        created_at:new Date()
    },
    {
        from:"Ketan",
        to:"karan",
        msg:"You are my best friend in whole world",
        created_at:new Date()
    }
]

 Chat.insertMany(allChats);


