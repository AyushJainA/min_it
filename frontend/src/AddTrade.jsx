import React, { useState } from "react";
import { API_BASE } from "./api";

export default function AddTrade() {
  const [type, setType] = useState("buy");
  const [userId, setUserId] = useState("");
  const [symbol, setSymbol] = useState("");
  const [shares, setShares] = useState("");
  const [price, setPrice] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!userId || !symbol || !shares || !price) {
      setMessage("Please fill all fields.");
      return;
    }

    try {
      const res = await API_BASE.post("/trades", {
        type,
        user_id: parseInt(userId),
        symbol,
        shares: parseInt(shares),
        price: parseFloat(price),
      });

      setMessage(`Trade added successfully! ID: ${res.data.id}`);
      setUserId("");
      setSymbol("");
      setShares("");
      setPrice("");
    } catch (err) {
      setMessage(`Error: ${err.response?.data?.error || err.message}`);
    }
  };

  return (
    <div style={{ padding: "20px", border: "1px solid #ccc", marginTop: "20px" }}>
      <h2>Add New Trade</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Type: </label>
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="buy">Buy</option>
            <option value="sell">Sell</option>
          </select>
        </div>
        <div>
          <label>User ID: </label>
          <input type="number" value={userId} onChange={(e) => setUserId(e.target.value)} />
        </div>
        <div>
          <label>Symbol: </label>
          <input type="text" value={symbol} onChange={(e) => setSymbol(e.target.value)} />
        </div>
        <div>
          <label>Shares: </label>
          <input type="number" value={shares} onChange={(e) => setShares(e.target.value)} />
        </div>
        <div>
          <label>Price: </label>
          <input type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} />
        </div>
        <button type="submit" style={{ marginTop: "10px" }}>Add Trade</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}
