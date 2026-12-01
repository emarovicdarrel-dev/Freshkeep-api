# FreshKeep API

A REST API with user authentication and a food shelf-life prediction endpoint, built with Express and MongoDB. It is the backend for [FreshKeep Basic](https://github.com/emarovicdarrel-dev/FreshKeepBasic), a native Android food-inventory app.

FreshKeep started as a class project concept (FreshKeep AI, an in-fridge sensor idea). This repo is the working software side: accounts, cloud-synced items, and data-backed expiry estimates. See the project site: https://emarovicdarrel-dev.github.io/freshkeep-ai/

## Stack

- Node.js and Express
- MongoDB Atlas (Mongoose)
- JWT authentication (jsonwebtoken, bcryptjs)
- Deployed on Render

Built entirely on an Android phone using Termux.

## Features

- Registration and login with hashed passwords
- JWT-protected item routes, so each user only sees their own data
- Add, list (soonest expiry first) and delete food items
- Shelf-life prediction by food and storage method, using USDA FoodKeeper and FDA storage guidance
- CORS enabled for use from a mobile app

## API reference

| Method | Route | Auth | Description |
|---|---|---|---|
| POST | /auth/register | No | Create an account, returns a token |
| POST | /auth/login | No | Log in, returns a token |
| GET | /items | Yes | List the logged-in user's items |
| POST | /items | Yes | Add an item |
| DELETE | /items/:id | Yes | Delete an item |
| GET | /predict | No | Estimated shelf life for a food and storage method |
| GET | /predict/search | No | Search the food database by name |

Protected routes expect this header:

    Authorization: Bearer <token>

### Predict a shelf life

    curl "https://freshkeep-api.onrender.com/predict?food=chicken&storage=fridge"

storage must be one of: counter, fridge, freezer. Example response:

    {"food":"chicken","category":"Meat","storage":"fridge","estimatedDays":2,"source":"USDA FoodKeeper / FDA storage guidance (general estimate)"}

If the food is not in the database yet, the API returns 404 and the app asks the user to set the expiry manually. If the food is not normally stored that way, estimatedDays is null with an explanatory message.

The data lives in data/foodDatabase.js (about 45 common foods). Values are general quality and safety windows, not guarantees. Always use your own judgment.

### Register and add an item

    curl -X POST https://freshkeep-api.onrender.com/auth/register -H "Content-Type: application/json" -d '{"username":"demo","password":"yourpassword"}'

    curl -X POST https://freshkeep-api.onrender.com/items -H "Content-Type: application/json" -H "Authorization: Bearer <token>" -d '{"name":"Milk","category":"Dairy","dateAdded":"26 Jul","expiryMillis":1756000000000}'

## Running locally

    npm install
    cp .env.example .env
    node server.js

Set these in .env:

- MONGODB_URI: your MongoDB Atlas connection string (include the database name)
- JWT_SECRET: a long random string, for example from: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

Never commit .env. It is listed in .gitignore.

## Notes

- Free-tier Render hosting spins down when idle, so the first request after a while can take up to about 50 seconds.
- expiryMillis is a Unix timestamp in milliseconds, matching what the Android app sends.
