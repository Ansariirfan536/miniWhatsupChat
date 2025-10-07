const express=require("express");
const app=express();
const port = 8080;
const mongoose=require("mongoose");
const multer = require('multer');
const path=require("path");
const Chat=require("./models/chat.js");
const methodOverride=require("method-override")

app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,"public")))
app.use(express.json()); // Middleware for parsing JSON
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"))

// Removed session configuration
// Middleware to check authentication
function isAuthenticated(req, res, next) {
    if (req.session.userId) {
        return next();
    }
    res.redirect('/login');
}

main()
.then((res)=>{
    console.log("connection sucessfuly");
   
})
.catch((err) => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

// IMAGE UPLOAD CODE-------------------------


const fs = require('fs');
const uploadDir = path.join(__dirname, 'public/uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}
// Multer Configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadPath = path.join(__dirname, 'public/uploads');
        cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    },
});
const upload = multer({ storage });

// Routes
app.put('/chats/:id', upload.single('image'), async (req, res) => {
    const { id } = req.params;
    const { from, to, msg } = req.body;

    // Ensure 'from', 'to', and 'msg' fields are provided
    if (!from || !to ) {
      
        return res.status(400).send("'from', 'to', and 'msg' fields are required.");
    }

    const imagePath = req.file ? `/uploads/${req.file.filename}` : undefined;
    const updateData = { from, to, msg, created_at: new Date() };
    if (imagePath) {
        updateData.image = imagePath;
    }

    try {
        const updatedChat = await Chat.findByIdAndUpdate(id, updateData, { runValidators: true, new: true });
        if (!updatedChat) {
            return res.status(404).send('Chat not found');
        }
        console.log("Chat updated :", imagePath);
        res.redirect('/chats');
    } catch (error) {
        console.error("Error updating chat:", error);
        res.status(500).send('Internal Server Error');
    }
});






//Index Route
app.get("/chats",async(req,res)=>{
    let chats=await Chat.find();
    let chatCount = chats.length; 
    res.render("index.ejs",{chats,chatCount})
})

//New route
app.get("/chats/new",(req,res)=>{
    res.render("new.ejs")
})

// Consolidated and fixed routes for creating and updating chats

// Create Route
app.post('/chats', upload.single('image'), async (req, res) => {
    console.log('Request body:', req.body); // Debugging log
    console.log('Uploaded file:', req.file); // Debugging log

    const { from, to, msg } = req.body;

    // Ensure 'from', 'to', and 'msg' fields are provided
    if (!from || !to || !msg) {
        console.log("Validation failed: 'from', 'to', and 'msg' are required.");
        return res.status(400).send("'from', 'to', and 'msg' fields are required.");
    }

    const imagePath = req.file ? `/uploads/${req.file.filename}` : undefined;

    const newChat = new Chat({
        from,
        to,
        msg,
        image: imagePath,
        created_at: new Date(),
    });

    try {
        await newChat.save();
        console.log("Chat was saved");
        res.redirect("/chats");
    } catch (err) {
        console.error("Error saving chat:", err);
        res.status(500).send("Internal Server Error");
    }
});

// Update Route
app.put('/chats/:id', upload.single('image'), async (req, res) => {
    console.log('Request body:', req.body); // Debugging log
    console.log('Uploaded file:', req.file); // Debugging log

    const { id } = req.params;
    const { from, to, msg } = req.body;

    // Ensure 'from', 'to', and 'msg' fields are provided
    if (!from || !to || !msg) {
        console.log("Validation failed: 'from', 'to', and 'msg' are required.");
        return res.status(400).send("'from', 'to', and 'msg' fields are required.");
    }

    const imagePath = req.file ? `/uploads/${req.file.filename}` : undefined;
    const updateData = { from, to, msg, created_at: new Date() };
    if (imagePath) {
        updateData.image = imagePath;
    }

    try {
        const updatedChat = await Chat.findByIdAndUpdate(id, updateData, { runValidators: true, new: true });
        if (!updatedChat) {
            return res.status(404).send('Chat not found');
        }
        console.log("Chat updated :", imagePath);
        res.redirect('/chats');
    } catch (error) {
        console.error("Error updating chat:", error);
        res.status(500).send('Internal Server Error');
    }
});


//Destroy Route
app.delete("/chats/:id",async(req,res)=>{
    let {id}=req.params;
    let deleteChat=await Chat.findByIdAndDelete(id);
    console.log(deleteChat);
    res.redirect("/chats");
})


// Edit Route
app.get('/chats/:id/edit', async (req, res) => {
    const { id } = req.params;

    try {
        const chat = await Chat.findById(id);
        if (!chat) {
            return res.status(404).send('Chat not found');
        }
        res.render('edit.ejs', { chat });
    } catch (error) {
        console.error('Error fetching chat:', error);
        res.status(500).send('Internal Server Error');
    }
});

app.get("/",(req,res)=>{
    res.send("root is working");
})

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});