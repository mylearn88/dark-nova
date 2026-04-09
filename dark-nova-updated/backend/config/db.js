const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        if (!process.env.MONGO_URI) {
            console.log("MONGO_URI not defined, waiting for configuration...");
            return;
        }
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);

        // Return the connection object for event listeners
        return conn.connection;
    } catch (error) {
        console.error(`Error: ${error.message}`);
        // Do not exit process, just log error so server can still run
        // process.exit(1); 
    }
};

module.exports = connectDB;
