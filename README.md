This is a MERN-based project with **Node.js, Express, PostgreSQL (backend)** and **React (frontend)**.  
It supports:

- Viewing all trades
- Searching trades by date
- Stock summary (OHLC: Open, High, Low, Close) by date


Backend 
"dependencies": {
    "cors": "^2.8.5",
    "dotenv": "^17.2.3",
    "express": "^5.1.0",
    "pg": "^8.16.3",
    "pkg": "^5.8.1"
  },
  "devDependencies": {
    "nodemon": "^3.1.10"
  }

Frontend 
"dependencies": {
    "@testing-library/dom": "^10.4.1",
    "@testing-library/jest-dom": "^6.9.1",
    "@testing-library/react": "^16.3.0",
    "@testing-library/user-event": "^13.5.0",
    "axios": "^1.12.2",
    "react": "^19.2.0",
    "react-dom": "^19.2.0",
    "react-scripts": "5.0.1",
    "web-vitals": "^2.1.4"
  },
---


schema 
CREATE TABLE trades (
    id SERIAL PRIMARY KEY,
    type VARCHAR(10) NOT NULL CHECK (type IN ('buy', 'sell')),
    user_id INT NOT NULL,
    symbol VARCHAR(10) NOT NULL,
    shares INT NOT NULL CHECK (shares > 0),
    price NUMERIC(10, 2) NOT NULL CHECK (price > 0),
    timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
