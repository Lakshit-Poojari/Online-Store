import { createContext, useContext, useEffect, useState } from "react";

const CurrencyContext = createContext();

const CurrencyProvider = ({ children }) => {
  const [rate, setRate] = useState(85);      // fallback INR rate
  const [currencyloading, setLoading] = useState(true);

  const fetchCurrencyRate = async () => {
    try {
      const res = await fetch("https://api.exchangerate-api.com/v4/latest/USD");
      const data = await res.json();
      setRate(data.rates.INR);               // ✅ update rate
    } catch (error) {
      console.error("Currency fetch failed:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCurrencyRate();
  }, []);

  return (
    <CurrencyContext.Provider value={{ rate, currencyloading }}>
      {children}
    </CurrencyContext.Provider>
  );
};

const useCurrencyContext = () => {
  return useContext(CurrencyContext);
};

export { CurrencyProvider, useCurrencyContext };
