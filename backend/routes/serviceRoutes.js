const express = require('express');
const router = express.Router();
const Service = require('../models/Service');
// const { protect, admin } = require('../middleware/authMiddleware'); // Will implement middleware later

// @desc    Fetch all services
// @route   GET /api/services
// @access  Public
router.get('/', async (req, res) => {
    try {
        const services = await Service.find({});
        res.json(services);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// @desc    Fetch single service
// @route   GET /api/services/:id
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const service = await Service.findById(req.params.id);
        if (service) {
            res.json(service);
        } else {
            res.status(404).json({ message: 'Service not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// @desc    Create a service
// @route   POST /api/services
// @access  Private/Admin (Public for now for seeding)
router.post('/', async (req, res) => {
    const { name, description, price, category, image } = req.body;

    try {
        const service = new Service({
            name,
            description,
            price,
            category,
            image,
        });

        const createdService = await service.save();
        res.status(201).json(createdService);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;
