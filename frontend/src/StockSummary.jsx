import React, { useState } from "react";
import axios from "axios";

const API_BASE = axios.create({
  baseURL: "http://localhost:7890", // your backend URL
});

function StockSummary() {
  const [date, setDate] = useState("");
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchStocks = async () => {
    if (!date) return;
    setLoading(true);
    setError("");
    try {
      const res = await API_BASE.get(`/stocks-summary?date=${date}`);
      setStocks(res.data.data || []);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch data");
      setStocks([]);
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Stock Summary (OHLC)</h2>

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <button onClick={fetchStocks}>Get Summary</button>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {stocks.length > 0 && (
        <table border="1" cellPadding="5" style={{ marginTop: "20px" }}>
          <thead>
            <tr>
              <th>Date</th>
              <th>Symbol</th>
              <th>Open</th>
              <th>High</th>
              <th>Low</th>
              <th>Close</th>
            </tr>
          </thead>
          <tbody>
            {stocks.map((stock, idx) => (
              <tr key={idx}>
                <td>{stock.date}</td>
                <td>{stock.symbol}</td>
                <td>{stock.open}</td>
                <td>{stock.high}</td>
                <td>{stock.low}</td>
                <td>{stock.close}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StockSummary;
