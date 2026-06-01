# Stock Management System (SMS)

**StockHub Ltd – Kigali, Rwanda**

A full-stack web application for managing stock inventory, warehouse transactions, and generating reports.

## Tech Stack

- **Frontend:** React 18 + Vite + Tailwind CSS v4 (Yellow/Black/Gray theme)
- **Backend:** Node.js + Express.js (ES modules)
- **Database:** MongoDB (Mongoose ODM)
- **HTTP Client:** Axios

## Project Structure

```
Student_National_Practical_Exam_2026/
├── backend-project/          # Node.js + Express API
│   ├── config/
│   ├── models/
│   │   ├── Product.js
│   │   ├── Warehouse.js
│   │   └── StockTransaction.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── products.js
│   │   ├── warehouses.js
│   │   ├── transactions.js
│   │   └── reports.js
│   ├── .env
│   ├── package.json
│   └── server.js
├── frontend-project/         # React + Vite + Tailwind
│   ├── src/
│   │   ├── api/axios.js
│   │   ├── components/Navbar.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── ProductPage.jsx
│   │   │   ├── WarehousePage.jsx
│   │   │   ├── TransactionsPage.jsx
│   │   │   └── ReportsPage.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── ERD.png                   # Entity Relationship Diagram
└── README.md
```

## Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [MongoDB](https://www.mongodb.com/) running locally (default port 27017) or use MongoDB Atlas

## Setup & Running

### 1. Clone / Navigate to the project

```bash
cd Student_National_Practical_Exam_2026
```

### 2. Backend Setup

```bash
cd backend-project
npm install
```

Create a `.env` file (or use the existing one):

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/stock_management
```

Start the backend:

```bash
npm start
# or
npm run dev    # with auto-restart on changes
```

The API will be available at `http://localhost:5000/api`.

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend-project
npm install
npm run dev
```

The frontend will be available at `http://localhost:3000`.

### 4. Login

Default credentials:

| Username | Password     |
| -------- | ------------ |
| admin    | password123  |

## API Endpoints

| Method | Endpoint                  | Description                |
| ------ | ------------------------- | -------------------------- |
| POST   | `/api/auth/login`         | User login                 |
| POST   | `/api/products`           | Create a product           |
| GET    | `/api/products`           | List all products          |
| POST   | `/api/warehouses`         | Create a warehouse         |
| GET    | `/api/warehouses`         | List all warehouses        |
| POST   | `/api/transactions`       | Create a transaction       |
| GET    | `/api/transactions`       | List all transactions      |
| GET    | `/api/transactions/:id`   | Get single transaction     |
| PUT    | `/api/transactions/:id`   | Update a transaction       |
| DELETE | `/api/transactions/:id`   | Delete a transaction       |
| GET    | `/api/reports/daily`      | Daily report               |
| GET    | `/api/reports/weekly`     | Weekly report              |
| GET    | `/api/reports/monthly`    | Monthly report             |

## Features

- **Authentication** – Simple login with session stored in localStorage
- **Product Management** – Add new products (insert only)
- **Warehouse Management** – Add new warehouses (insert only)
- **Transaction Management** – Full CRUD (create, read, update, delete) for stock movements (IN/OUT)
- **Reports** – Daily, weekly, and monthly reports showing:
  - Available stock per product
  - Stock-in quantities per product
  - Stock-out quantities per product
- **Responsive UI** – Works on mobile, tablet, and desktop
- **Yellow/Black/Gray Theme** – Tailwind CSS with custom color palette

## ERD

See `ERD.png` for the Entity Relationship Diagram.
