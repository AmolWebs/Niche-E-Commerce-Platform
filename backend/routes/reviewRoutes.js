const express = require('express');
const router = express.Router();
const Review = require('../models/Review');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = await User.findById(decoded.id).select('-password');
            next();
        } catch (error) {
            res.status(401).json({ message: 'Not authorized' });
        }
    } else {
        res.status(401).json({ message: 'Not authorized' });
    }
};

// @desc    Create new review
// @route   POST /api/reviews
// @access  Private
router.post('/', protect, async (req, res) => {
    const { service, rating, comment } = req.body;

    try {
        const review = new Review({
            user: req.user._id,
            service,
            rating,
            comment,
        });

        const createdReview = await review.save();
        res.status(201).json(createdReview);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// @desc    Get reviews for a service
// @route   GET /api/reviews/:serviceId
// @access  Public
router.get('/:serviceId', async (req, res) => {
    try {
        const reviews = await Review.find({ service: req.params.serviceId }).populate('user', 'name');
        res.json(reviews);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;
