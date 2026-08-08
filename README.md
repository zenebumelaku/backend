# Call Options App

A simple Express web app to browse call options and send messages. Built with Node.js, Express, and EJS.

## Stack

- **Node.js** + **Express 5**
- **EJS** — templating
- **CSS** — single shared stylesheet (`public/style.css`)
- In-memory data (no database)

## Project Structure

```
├── controllers/
│   └── callcontroller.js   # Call option logic
├── routes/
│   ├── home.js             # GET /
│   ├── calls.js            # GET /calls, GET /calls/:Id
│   └── index.js            # GET /messages, POST /messages
├── views/
│   ├── home.ejs            # Home page
│   ├── calls.ejs           # All call options
│   ├── call.ejs            # Single call option detail
│   ├── index.ejs           # Messages page
│   └── 404.ejs             # 404 page
├── public/
│   └── style.css           # Shared styles (dark pink theme)
├── db.js                   # In-memory data + helper functions
└── index.js                # App entry point (port 3001)
```

## Getting Started

```bash
npm install
node index.js
```

Open [http://localhost:3001](http://localhost:3001)

## Routes

| Method | Route        | Description               |
| ------ | ------------ | ------------------------- |
| GET    | `/`          | Home page                 |
| GET    | `/calls`     | List all call options     |
| GET    | `/calls/:Id` | Single call option detail |
| GET    | `/messages`  | View all messages         |
| POST   | `/messages`  | Post a new message        |

## Data

Call options are stored in memory in `db.js`:

| ID  | Name      | Strike | Expiry     | Premium |
| --- | --------- | ------ | ---------- | ------- |
| 1   | AAPL Call | $150   | 2025-12-19 | $5.2    |
| 2   | TSLA Call | $250   | 2025-11-21 | $8.7    |
| 3   | AMZN Call | $180   | 2025-10-17 | $6.1    |
