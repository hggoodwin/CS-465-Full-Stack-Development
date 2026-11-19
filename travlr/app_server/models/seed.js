
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

const Trip = require('./travlr');

const dbURI = 'mongodb://127.0.0.1/travlr';

async function seedDatabase() {
    try {
        await mongoose.connect(dbURI);
        console.log('Connected to MongoDB');

        const filePath = path.join(__dirname, '../../data/trips.json');
        const trips = JSON.parse(fs.readFileSync(filePath, 'utf8'));

        // Remove existing trips to prevent duplicates
        await Trip.deleteMany({});
        console.log('Existing trips removed');

        // Validate and insert sample trips
        const result = await Trip.insertMany(trips);
        console.log(`${result.length} trips successfully inserted`);

    } catch (error) {
        console.error('Database seeding failed:', error);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
        console.log('Database connection closed');
    }
}

seedDatabase();
