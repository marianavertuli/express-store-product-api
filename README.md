# Express.js Store & Product API

A simple **RESTful API** built with **Express.js** that manages **Stores** and **Products**.  
The API supports full CRUD operations and uses **MongoDB** for persistence.  
All request inputs are validated with **Zod**.
Integration tests are handled with **Jest/Supertest**.

---

## Features
- **Controllers**:  
  - **Store** → Get All, Get By ID, Create, Update, Delete  
  - **Product** → Get All, Get By ID, Create, Update, Delete  
- **Database**: MongoDB for storage  
- **Validation**: Request payloads validated with Zod  
- **Testing**: Integration tests included  

---

## Environment Variables
The following environment variables must be set:

| Variable | Description |
|----------|-------------|
| `PORT` | Port where the application will run |
| `MONGODB_CONNECTION_STRING` | MongoDB connection string for the main database |
| `MONGODB_TEST_CONNECTION_STRING` | MongoDB connection string for the test database |

Create a `.env` file in the project root and set the variables (follow the example bellow):

```env
PORT=3000
MONGODB_CONNECTION_STRING=mongodb://localhost:27017/store_api
MONGODB_TEST_CONNECTION_STRING=mongodb://localhost:27017/store_api_test
```

## Installation & Usage
1. Clone the repository and navigate to the project:

```bash
git clone https://github.com/marianavertuli/express-store-product-api.git
cd express-store-product-api
```

2. Install dependencies:

```bash
npm install
```

or

```bash
yarn
```

3. Run the application:

```bash
npm run start
```

or

```bash
yarn start
```

#### The API will be available at:
- `http://localhost:3000`


## Running Tests

Run the API integration tests with:

```bash
npm run test
```

or

```bash
yarn test
```


## API Endpoints

#### Store
- `GET /stores`: Get all stores
- `GET /stores/:id`: Get store by ID
- `POST /stores`: Create a new store
- `PUT /stores/:id`: Update store by ID
- `DELETE /stores/:id`: Delete store by ID

#### Product
- `GET /products`: Get all products
- `GET /products/:id`: Get product by ID
- `POST /products`: Create a new product
- `PUT /products/:id`: Update product by ID
- `DELETE /products/:id`: Delete product by ID


## Tech Stack
- **Express.js** (API framekwork)
- **MongoDB** (database)
- **Zod** (schema validation)
- **Jest/Supertest** (testing)