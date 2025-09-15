require('dotenv').config();
const mongoose = require('mongoose');
const request = require('supertest');

const { createApp } = require('../src/createApp');


const app = createApp();


// Set up tests
describe("/", () => {
  beforeAll(() => {
    // Set up DB connection
    mongoose
    .connect(process.env.MONGODB_TEST_CONNECTION_STRING)
    .then(() => console.log("Connected to Test DB"))
    .catch((error) => console.log(`Error ${error}`));
  
  });

  test("It should response the GET method", async () => {
    const response = await request(app).get("/");
    expect(response.statusCode).toBe(200);
    expect(response.body).toStrictEqual({"status": "Express API is running!"});
  });

  afterAll(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
  });
});

