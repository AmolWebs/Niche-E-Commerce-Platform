const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    category: {
        type: String,
        required: true, // e.g., 'Plumbing', 'Cleaning'
    },
    image: {
        type: String, // URL to image
        default: 'https://via.placeholder.com/150'
    },
    provider: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        // required: true // Optional: if services are platform-managed or provider-managed
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Service', serviceSchema);
