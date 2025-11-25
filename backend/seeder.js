const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Service = require('./models/Service');

dotenv.config();

mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});

const services = [
    {
        name: 'Plumbing',
        description: 'Expert plumbing services for leaks, fittings, and installations.',
        price: 500,
        category: 'Plumbing',
        image: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80'
    },
    {
        name: 'Electrician',
        description: 'Certified electricians for wiring, repairs, and installations.',
        price: 600,
        category: 'Electrician',
        image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80'
    },
    {
        name: 'Home Cleaning',
        description: 'Deep cleaning services for your home.',
        price: 1200,
        category: 'Cleaning',
        image: 'https://images.unsplash.com/photo-1581578731117-104f8a3d46a8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80'
    },
    {
        name: 'Beautician',
        description: 'Professional beauty services at your doorstep.',
        price: 800,
        category: 'Beauty',
        image: 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80'
    },
    {
        name: 'AC Repair',
        description: 'AC servicing, repair, and installation.',
        price: 700,
        category: 'Appliance Repair',
        image: 'https://images.unsplash.com/photo-1621905252507-b35a830137e2?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80'
    }
];

const importData = async () => {
    try {
        await Service.deleteMany();
        await Service.insertMany(services);
        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

importData();
