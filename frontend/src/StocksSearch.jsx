import React, { useEffect, useState } from "react";
import axios from "axios";

const API_BASE = axios.create({
  baseURL: "http://localhost:7890"
});

export default function StockSearch() {
  const [date, setDate] = useState("");
  const [trades, setTrades] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [alltrades, setAllTrades] = useState([]);

    useEffect(() => {
    API_BASE.get("/trades").then(res => {
      setAllTrades(res.data);
    });
  }, []);


  const handleSearch = async () => {
    if (!date) {
      setError("Please select a date");
      return;
    }
    setError("");
    setLoading(true);

    try {
      const res = await API_BASE.get(`/trades-by-date?date=${date}`);
      setTrades(res.data);
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px", border: "1px solid #ccc", marginBottom: "20px" }}>
      <h2>Search Trades by Date</h2>

      <div style={{ marginBottom: "10px" }}>
        <input type="date" value={date} onChange={e => setDate(e.target.value)} />
        <button onClick={handleSearch} style={{ marginLeft: "10px" }}>
          Search
        </button>
      </div>

      {loading && <p>Loading trades...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {trades.length > 0 ? (
        <table border="1" cellPadding="5" style={{ marginTop: "10px" }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>User ID</th>
              <th>Type</th>
              <th>Symbol</th>
              <th>Shares</th>
              <th>Price</th>
              <th>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {trades.map(trade => (
              <tr key={trade.id}>
                <td>{trade.id}</td>
                <td>{trade.user_id}</td>
                <td>{trade.type}</td>
                <td>{trade.symbol}</td>
                <td>{trade.shares}</td>
                <td>{trade.price}</td>
                <td>{new Date(trade.timestamp).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        !loading && <p>No trades found for this date.</p>
      )}
    </div>
  );
}
