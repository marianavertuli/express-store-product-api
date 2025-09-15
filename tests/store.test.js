require('dotenv').config();
const mongoose = require('mongoose');
const request = require('supertest');

const { createApp } = require('../src/createApp');


const app = createApp();


// Set up tests
describe("/api/stores", () => {
  let store;
  beforeAll(() => {
    // Set up DB connection
    mongoose
    .connect(process.env.MONGODB_TEST_CONNECTION_STRING)
    .then(() => console.log("Connected to Test DB"))
    .catch((error) => console.log(`Error ${error}`));
    testStore = {
      "name": "new store",
      "email": "newstore@newstore.com",
      "phone": "99999-9999",
      "address": "First street av., 1005",
      "image": ""  
    }
  
  });

  test("It should response the GET method with no store", async () => {
    const response = await request(app).get("/api/stores");
    expect(response.statusCode).toBe(200);
    expect(response.body).toStrictEqual([]);
  });


  test("It should response the POST method", async () => {
    const response = await request(app).post("/api/stores").send(testStore);
    testStore.id = response.body._id
    expect(response.statusCode).toBe(200);
  });

  test("It should response the PUT method", async () => {
    testStore.name = "Updated store name"
    const response = await request(app).put(`/api/stores/${testStore.id}`).send(testStore);
    expect(response.statusCode).toBe(200);
    expect(response.body.name).toBe(testStore.name);
  });

  test("It should response the GET method by id method", async () => {
    const response = await request(app).get(`/api/stores/${testStore.id}`);
    expect(response.statusCode).toBe(200);
    expect(response.body.name).toBe(testStore.name);
    expect(response.body.email).toBe(testStore.email);
    expect(response.body.phone).toBe(testStore.phone);
    expect(response.body.address).toBe(testStore.address);
  });

  
  test("It should response the DELETE method", async () => {
    const response = await request(app).delete(`/api/stores/${testStore.id}`);
    expect(response.statusCode).toBe(200);
  });

  test("It should response the GET BY ID method with no store", async () => {
    const response = await request(app).get(`/api/stores/${testStore.id}`);
    expect(response.statusCode).toBe(200);
    expect(response.body).toStrictEqual(null);
  });

  afterAll(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
  });
});

