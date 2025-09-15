require('dotenv').config();
const mongoose = require('mongoose');
const request = require('supertest');

const { createApp } = require('../src/createApp');


const app = createApp();


// Set up tests
describe("/api/products", () => {
  let product;
  let store;
  beforeAll(() => {
    // Set up DB connection
    mongoose
    .connect(process.env.MONGODB_TEST_CONNECTION_STRING)
    .then(() => console.log("Connected to Test DB"))
    .catch((error) => console.log(`Error ${error}`));

    testProduct = {
      "name": "Test product",
      "quantity": 130,
      "price": 18,
      "image": "",
      "store": ""  
    }
    testStore = {
      "name": "new store",
      "email": "newstore@newstore.com",
      "phone": "99999-9999",
      "address": "First street av., 1005",
      "image": ""  
    }
  
  });

  test("It should response the GET method with no product", async () => {
    const response = await request(app).get("/api/products");
    expect(response.statusCode).toBe(200);
    expect(response.body).toStrictEqual([]);
  });

  test("It should response the POST method with error due to no store", async () => {
    const response = await request(app).post("/api/products").send(testProduct);
    expect(response.statusCode).toBe(500);
  });

  test("It should response the POST method", async () => {
    const store = await request(app).post("/api/stores").send(testStore);
    testProduct.store = store.body._id
    const response = await request(app).post("/api/products").send(testProduct);
    testProduct.id = response.body._id
    expect(response.statusCode).toBe(200);
  });

  test("It should response the PUT method", async () => {
    testProduct.name = "Updated test name"
    const response = await request(app).put(`/api/products/${testProduct.id}`).send(testProduct);
    expect(response.statusCode).toBe(200);
    expect(response.body.name).toBe(testProduct.name);
  });

  test("It should response the GET method by id method", async () => {
    const response = await request(app).get(`/api/products/${testProduct.id}`);
    expect(response.statusCode).toBe(200);
    expect(response.body.name).toBe(testProduct.name);
    expect(response.body.quantity).toBe(testProduct.quantity);
    expect(response.body.price).toBe(testProduct.price);
    expect(response.body.store).toBe(testProduct.store);
  });

  
  test("It should response the DELETE method", async () => {
    const response = await request(app).delete(`/api/products/${testProduct.id}`);
    expect(response.statusCode).toBe(200);
  });

  test("It should response the GET BY ID method with no product", async () => {
    const response = await request(app).get(`/api/products/${testProduct.id}`);
    expect(response.statusCode).toBe(200);
    expect(response.body).toStrictEqual(null);
  });

  afterAll(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
  });
});

