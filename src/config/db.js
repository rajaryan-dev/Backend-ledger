const mongoose = require("mongoose");

let connectionPromise;

function connectToDB() {
    if (mongoose.connection.readyState === 1) {
        return Promise.resolve(mongoose.connection);
    }

    if (!process.env.MONGO_URI) {
        return Promise.reject(new Error("MONGO_URI is required"));
    }

    if (!connectionPromise || mongoose.connection.readyState === 0) {
        connectionPromise = mongoose.connect(process.env.MONGO_URI)
            .then(connection => {
                console.log("Server is connected to DB");
                return connection;
            })
            .catch(error => {
                connectionPromise = undefined;
                console.error("Error connecting to DB:", error.message);
                throw error;
            });
    }

    return connectionPromise;
}

module.exports = connectToDB;
