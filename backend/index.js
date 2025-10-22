import dotenv from 'dotenv';
import express from 'express';
import pkg from 'pg';
import cors from 'cors';

dotenv.config();
const { Pool } = pkg;
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const PORT = process.env.PORT;

const app = express();
app.use(express.json());
app.use(cors());

app.post('/trades', async (req, res) => {
    console.log('Received trade data:', req.body);
    try {
        const { type, user_id, symbol, shares, price } = req.body;

        if (!type || !user_id || !symbol || !shares || !price ) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const result = await pool.query(
            `INSERT INTO trades (type, user_id, symbol, shares, price)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
            [type, user_id, symbol, shares, price]
        );

        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

app.get('/trades', async (req, res) => {
    try {
        const { type, user_id } = req.query;
        let query = 'SELECT * FROM trades';
        console.log('Query parameters:', req.query);
        const params = [];

        if (type && user_id) {
            query += ' WHERE type = $1 AND user_id = $2';
            params.push(type, user_id);
        } else if (type) {
            query += ' WHERE type = $1';
            params.push(type);
        } else if (user_id) {
            query += ' WHERE user_id = $1';
            params.push(user_id);
        }
        query += ' ORDER BY id ASC';
        const result = await pool.query(query, params);

        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

app.get('/trades/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM trades WHERE id = $1', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Trade not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});


// Get trades by date
app.get('/trades-by-date', async (req, res) => {
  try {
    const { date } = req.query;

    if (!date) {
      return res.status(400).json({ error: "Date query parameter is required (YYYY-MM-DD)" });
    }

    // Convert input date to start and end timestamps
    const start = new Date(date);
    start.setHours(0, 0, 0, 0); // start of day
    const end = new Date(date);
    end.setHours(23, 59, 59, 999); // end of day
    console.log(start.getTime(), end.getTime());
    console.log(start, end);

    // Query trades in the timestamp range
    const result = await pool.query(
      'SELECT * FROM trades WHERE timestamp >= $1 AND timestamp <= $2 ORDER BY id ASC',
      [start, end]
    );

    res.json(result.rows); // return array of trades
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

app.get("/stocks-summary", async (req, res) => {
  try {
    const { date } = req.query;

    if (!date) {
      return res.status(400).json({ error: "Date query parameter is required (YYYY-MM-DD)" });
    }

    const start = new Date(date);
    start.setHours(0, 0, 0, 0);
    const end = new Date(date);
    end.setHours(23, 59, 59, 999);

    const result = await pool.query(
      `SELECT
         symbol,
         (SELECT price FROM trades t2 WHERE t2.symbol = t1.symbol AND timestamp >= $1 AND timestamp <= $2 ORDER BY timestamp ASC LIMIT 1) AS open,
         (SELECT price FROM trades t3 WHERE t3.symbol = t1.symbol AND timestamp >= $1 AND timestamp <= $2 ORDER BY timestamp DESC LIMIT 1) AS close,
         MAX(price) AS high,
         MIN(price) AS low
       FROM trades t1
       WHERE timestamp >= $1 AND timestamp <= $2
       GROUP BY symbol
       ORDER BY symbol`,
      [start, end]
    );
    const options = { day: "numeric", month: "long", year: "numeric" };
    const formattedDate = start.toLocaleDateString("en-US", options);

    const data = result.rows.map(row => ({
      date: formattedDate,
      symbol: row.symbol,
      open: row.open,
      high: row.high,
      low: row.low,
      close: row.close
    }));

    res.json({ data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});



app.all('/trades', (req, res, next) => {
  if (['DELETE', 'PUT', 'PATCH'].includes(req.method)) {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  next();
});

app.all('/trades/:id', (req, res, next) => {
  if (['DELETE', 'PUT', 'PATCH'].includes(req.method)) {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  next();
});


app.get("/", (req, res) => {
  res.send(`Server running on port abc ${PORT}`);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});