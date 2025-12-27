const mongoose = require('mongoose');

const PropertySchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: String, required: true }, // URL to placeholder image
    location: { type: String, required: true },
    bedrooms: { type: Number, required: true },
}, { timestamps: true });

module.exports = mongoose.model('Property', PropertySchema);
