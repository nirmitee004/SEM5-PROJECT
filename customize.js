const express = require('express');
const mongoose = require('mongoose');
const multer = require('multer');
const cors = require('cors');
const app = express();
app.use(cors());

// MongoDB Connection
mongoose.connect('mongodb+srv://customize_db:kFxvkb2jGPpCLF00@cluster0.vvezjvz.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0', {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

// Schema
const FrameSchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: String,
    frameType: String,
    frameSize: String,
    photoPath: String,
    message: String,
    date: { type: Date, default: Date.now }
});
const Frame = mongoose.model('Frame', FrameSchema);

// File Upload Setup
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage: storage });

// POST route
app.post('/upload', upload.single('photo'), async (req, res) => {
    try {
        const frame = new Frame({
            ...req.body,
            photoPath: req.file.path
        });
        await frame.save();
        res.json({ success: true });
    } catch (error) {
        console.error(error);
        res.json({ success: false });
    }
});

app.listen(3000, () => console.log('Server running on port 3000'));
