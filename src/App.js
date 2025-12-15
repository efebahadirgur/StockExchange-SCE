import { useState, useEffect, useCallback } from "react";

export default function App() {
  return (
    <div className="App">
      <DataFetchTry />
    </div>
  );
}

function formatTime(unixTimestamp) {
  const date = new Date(unixTimestamp * 1000);
  return (
    <span>
      {date.getFullYear()}-{date.getMonth() + 1}-{date.getDate()} <br />
      {date.getHours()}:{date.getMinutes()}:{date.getSeconds()}
    </span>
  );
}

function DataFetchTry() {
  const API_KEY = "d4rolb1r01qi8t3hqujgd4rolb1r01qi8t3hquk0"; 

  const [stockList, setStockList] = useState([]); 
  const [symbol, setSymbol] = useState("");
  const [minutes, setMinutes] = useState("");
  const [seconds, setSeconds] = useState("");

  const fetchedData = useCallback(async () => {
    if (!symbol) return;

    const url = `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${API_KEY}`;
    
    try {
      const response = await fetch(url);
      const result = await response.json();

      setStockList((prevList) => [...prevList, result]);

    } catch (error) {
      console.error(error);
    }
  }, [symbol, API_KEY]);

  useEffect(() => {
    if (!minutes && !seconds) return;
    const delayMs = ((parseInt(minutes) || 0) * 60000) + ((parseInt(seconds) || 0) * 1000);

    if (delayMs <= 0) return;

    setStockList([]); 

    console.log(`Timer set for ${delayMs}ms`);
    const intervalId = setInterval(() => {
        fetchedData();
    }, delayMs);

    return () => clearInterval(intervalId);
  }, [minutes, seconds, fetchedData]);

  return (
    <div>
      <div style={{ marginBottom: "20px" }}>
        <input type="number" placeholder="MIN" value={minutes} onChange={(e) => setMinutes(e.target.value)} style={{width: "50px"}}/>
        <input type="number" placeholder="SEC" value={seconds} onChange={(e) => setSeconds(e.target.value)} style={{width: "50px"}}/>
        <input type="text" placeholder="SYMBOL" value={symbol} onChange={(e) => setSymbol(e.target.value)}/>
        <button onClick={fetchedData}>SUBMIT</button>
      </div>

      <table border="1" style={{ width: "100%", textAlign: "center", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ backgroundColor: "#f0f0f0", color: "#3aafa9" }}>
            <th>Open Price</th>
            <th>High Price</th>
            <th>Low Price</th>
            <th>Current Price</th>
            <th>Previous Close</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          {stockList.map((stock, index) => (
            <tr key={index}>
              <td>${stock.o}</td>
              <td>${stock.h}</td>
              <td>${stock.l}</td>
              <td>${stock.c}</td>
              <td>${stock.pc}</td>
              <td>
                 {stock.t ? formatTime(stock.t) : "N/A"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

