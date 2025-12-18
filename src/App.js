import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");
  const [currencies, setCurrencies] = useState([]);
  const [convertedAmount, setConvertedAmount] = useState(null);

  const API_URL = `https://api.exchangerate-api.com/v4/latest/${fromCurrency}`;

  useEffect(() => {
    fetch("https://api.exchangerate-api.com/v4/latest/USD")
      .then((res) => res.json())
      .then((data) => {
        console.log(data, "data");
        setCurrencies(Object.keys(data.rates));
      });
  }, []);

  const convertCurrency = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();

    const rate = data.rates[toCurrency];
    const result = (amount * rate).toFixed(2);
    setConvertedAmount(result);
  };
  return (
    <div className="container">
      <h1>CodeWithAswin</h1>
      <h2>Currency Converter</h2>
      <div className="converter-box">
        <div className="input-group">
          <label>Amount</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>
        <div className="row">
          <div className="input-group">
            <label>From</label>
            <select
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
            >
              {currencies.map((cur) => (
                <option key={cur} value={cur}>
                  {cur}
                </option>
              ))}
            </select>
          </div>

          <div className="input-group">
            <label>To</label>
            <select
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
            >
              {currencies.map((cur) => (
                <option key={cur} value={cur}>
                  {cur}
                </option>
              ))}
            </select>
          </div>
        </div>
        <button className="convert-btn" onClick={convertCurrency}>
          Convert
        </button>
        {convertedAmount !== null && (
          <div className="result">
            <p>
              {amount} {fromCurrency} ={" "}
            </p>
            <strong>
              {convertedAmount} {toCurrency}
            </strong>
          </div>
        )}
      </div>
    </div>
  );
}
