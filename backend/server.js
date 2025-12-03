//Dependencies Imports
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Car = require("./models/car");
require("dotenv").config();

//Initializations
const server = express();
const port = 3000;
const { DB_URI } = process.env;

//Middleware
server.use(cors());
server.use(express.urlencoded({ extended: true }));
server.use(express.json());

//Server start
mongoose
  .connect(DB_URI)
  .then(() => {
    server.listen(port, () => {
      console.log(`Connected to DB\nServer listening on ${port}`);
    });
  })
  .catch((error) => console.log(error));

//Routes
//Root route
server.get("/", (request, response) => {
  response.send("Server is Live!");
});

//Cars GET route
server.get("/cars", async (request, response) => {
  const cars = await Car.find();
  response.send(cars);
});
