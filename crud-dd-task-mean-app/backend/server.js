const mongoose = require('mongoose');

const mongoURI = process.env.MONGO_URI || "mongodb://mongo-container:27017/yourdbname";

mongoose.connect(mongoURI)
  .then(() => console.log("Connected to MongoDB successfully"))
  .catch(err => console.error("Cannot connect to the database!", err));

const express = require('express');
const app = express();

app.listen(8080, '0.0.0.0', () => {
  console.log("Server is running on port 8080");
});
