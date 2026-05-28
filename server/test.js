const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

async function run() {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/resqme');
        const user = await User.create({
            name: 'Test',
            email: 'testing_error@resqme.in',
            password: 'password123'
        });
        console.log("Success", user);
    } catch (e) {
        console.error("FULL_ERROR:");
        console.error(e.stack);
    }
    process.exit();
}
run();
