const app = require("../src/app");
const connectToDB = require("../src/config/db");

module.exports = async function handler(req, res) {
    await connectToDB();
    return app(req, res);
};
