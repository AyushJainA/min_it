import React from "react";
import StocksSearch from "./StocksSearch";
import AddTrade from "./AddTrade";
import StockSummary from "./StockSummary";

function App() {
  return (
    <div>
      <StocksSearch />
      <AddTrade />
      <StockSummary />
    </div>
  );
}

export default App;
