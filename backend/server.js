const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// MongoDB Connection
const connectDB = async () => {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/mern-real-estate');
        console.log('MongoDB Connected Successfully');
    } catch (err) {
        console.error('MongoDB Connection Error:', err);
        process.exit(1);
    }
};
connectDB();

// Image Placeholder - REPLACE THIS URL WITH YOUR OWN IMAGE LINKS
const PLACEHOLDER_IMAGE_URL = "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=500";


// Routes
const User = require('./models/User');
const Property = require('./models/Property');

// Signup
app.post('/api/signup', async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = new User({ username, password });
        await user.save();
        res.status(201).json({ message: 'User created successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Login
app.post('/api/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username, password });
        if (user) {
            res.json({ message: 'Login successful', userId: user._id });
        } else {
            res.status(401).json({ error: 'Invalid credentials' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get Properties
app.get('/api/properties', async (req, res) => {
    try {
        const properties = await Property.find();
        res.json(properties);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Contact Route
const Contact = require('./models/Contact');
app.post('/api/contact', async (req, res) => {
    try {
        const { propertyId, name, email, phone, message } = req.body;
        const contact = new Contact({ propertyId, name, email, phone, message });
        await contact.save();
        res.status(201).json({ message: 'Inquiry sent successfully!' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Seed Properties (Optional helper)
app.post('/api/seed', async (req, res) => {
    try {
        await Property.deleteMany({});
        const properties = [
            {
                title: "Luxury Apartment",
                description: "Beautiful 3BHK in city center",
                price: 15000000,
                // IMAGE HOLDER: Replace the variable below with your actual image URL string if desired
                image: PLACEHOLDER_IMAGE_URL,
                location: "Mumbai",
                bedrooms: 3
            },
            {
                title: "Cozy Villa",
                description: "Peaceful villa with garden",
                price: 25000000,
                // IMAGE HOLDER
                image: PLACEHOLDER_IMAGE_URL,
                location: "Bangalore",
                bedrooms: 4
            },
            {
                title: "Modern Studio",
                description: "Compact studio near metro",
                price: 5000000,
                // IMAGE HOLDER
                image: PLACEHOLDER_IMAGE_URL,
                location: "Delhi",
                bedrooms: 1
            }
        ];
        await Property.insertMany(properties);
        res.json({ message: "Properties seeded successfully" });
    } catch (error) {
        console.error("Seeding error:", error);
        res.status(500).json({ error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
