# MongoDB Case Study 02 — FastBite Backend

## Overview

This project demonstrates how to perform **CRUD operations (Create, Read, Update, Delete)** using MongoDB in a Node.js + TypeScript environment.

The system simulates a food delivery backend (FastBite) where:

* Dishes are managed dynamically
* Orders are created and updated
* Data is queried and modified efficiently

---

## Tech Stack

* Node.js
* TypeScript
* MongoDB (Native Driver)

---

## Project Structure

```
mongo_db_casestudy_02/
│
├── package.json        # Project configuration & dependencies
├── tsconfig.json       # TypeScript configuration
├── sampleData.json     # Optional sample data
├── solution.ts         # Main implementation (CRUD + Orders)
└── README.md           # Documentation
```

---

## Setup Instructions

### 1. Install dependencies

```
npm install
```

---

### 2. Start MongoDB

Make sure MongoDB is running locally:

```
mongod
```

---

### 3. Run the project

```
npm start
```

---

## Features Implemented

### 1. Create (Insert)

* Insert multiple dishes using `insertMany`
* Create customer orders using `insertOne`

---

### 2. Read (Query)

* Find all available dishes
* Find dishes under a certain price
* Filter by tags (e.g., vegan dishes)
* Use projection to return selected fields

---

### 3. Update

* Increase price using `$inc`
* Update availability using `$set`
* Add tags using `$push`

---

### 4. Delete

* Delete unavailable dishes using `deleteMany`
* Delete specific dishes using `deleteOne`

---

### 5. Orders Management

* Create new orders
* Update order status (e.g., preparing → delivered)
* Retrieve delivered orders

---

## Key Concepts Learned

* MongoDB CRUD operations
* Query filtering and operators (`$lt`, `$gt`, `$or`)
* Update operators (`$set`, `$inc`, `$push`)
* Projection and data shaping
* Async/await for database operations
* Error handling with try/catch
* Type safety using TypeScript

---

## Mental Model

Every database operation follows:

```
1. Connect to database
2. Select collection
3. Apply filter (what to find)
4. Perform action (what to do)
5. Handle result / errors
6. Close connection
```

---

## Author

Nitheesh Chandra
