# FreshKeep API

A small REST API with user authentication, built with Express and MongoDB. It's the backend for [FreshKeep Basic](https://github.com/emarovicdarrel-dev/FreshKeepBasic), a native Android food-inventory app.

Originally started as a class assignment prototype (FreshKeep AI - an in-fridge sensor and spoilage-prediction concept); this repo is the working backend built to support a simplified companion app.

## Stack

- Node.js + Express
- MongoDB Atlas (via Mongoose)
- JWT authentication (jsonwebtoken + bcryptjs)
- Deployed on Render

Built entirely on an Android phone, using Termux as the development environment.

## Features

- User registration and login with hashed passwords
- JWT-protected routes - each user only sees their own data
- CRUD for food items: add, list (sorted by soonest expiry), delete
- CORS-enabled for use from a mobile app

## API Reference

| Method | Route | Auth required | Description |
|---|---|---|---|
| POST | /auth/register | No | Create an account, returns a token |
| POST | /auth/login | No | Log in, returns a token |
| GET | /items | Yes | List the logged-in user's items |
| POST | /items | Yes | Add a new item |
| DELETE | /items/:id | Yes | Delete an item |

All protected routes expect a header: Authorization: Bearer <token>

### Example: register

curl -X POST https://freshkeep-api.onrender.com/auth/register -H "Content-Type: application/json" -d '{"username":"darrel","password":"yourpassword"}'

### Example: add an item

curl -X POST https://freshkeep-api.onrender.com/items -H "Content-Type: application/json" -H "Authorization: Bearer <token>" -d '{"name":"Milk","category":"Dairy","dateAdded":"26 Jul","expiryMillis":1756000000000}'

## Running locally

npm install
cp .env.example .env
node server.js

## Notes

- Free-tier Render hosting spins down after inactivity; the first request after idle time can take up to ~50 seconds.
- expiryMillis is a Unix timestamp in milliseconds, matching what the Android app sends.
