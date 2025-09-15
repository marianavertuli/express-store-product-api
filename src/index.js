require('dotenv').config();

const mongoose = require('mongoose');
const { createApp } = require('./createApp');

const app = createApp();

// Set up app and DB connection
const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGODB_CONNECTION_STRING).then(() => {
    console.log("Connected to DB");
    app.listen(PORT, () => {
        console.log(`App is listening in port ${PORT}`);
    });
}).catch((err) => {
    console.log(err);
    console.log("Connection failed");
});