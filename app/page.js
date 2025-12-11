"use client";

import { useState } from "react";
import SymbolsList from "./components/SymbolsList";
export default function Home() {
  const [form, setForm] = useState({
    Symbol: "",
    HigherBuyTrigger: "",
    HigherBuyValue: "",
    HigherSellValue: "",
    HigherStopLoss: "",
    HigherQuantity: "",
    LowerBuyTrigger: "",
    LowerBuyValue: "",
    LowerSellValue: "",
    LowerStopLoss: "",
    LowerQuantity: "",
  });

  const [loading, setLoading] = useState(false);


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      symbol: form.Symbol,
      higher: {
        buyTrigger: Number(form.HigherBuyTrigger),
        buyValue: Number(form.HigherBuyValue),
        sellValue: Number(form.HigherSellValue),
        stopLoss: Number(form.HigherStopLoss),
        quantity: Number(form.HigherQuantity),
      },
      lower: {
        buyTrigger: Number(form.LowerBuyTrigger),
        buyValue: Number(form.LowerBuyValue),
        sellValue: Number(form.LowerSellValue),
        stopLoss: Number(form.LowerStopLoss),
        quantity: Number(form.LowerQuantity),
      }
    };

    try {
      const res = await fetch("http://localhost:4000/api/config", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      console.log(await res.json());
    } catch (error) {
      console.error("Save error:", error);
    }

    setLoading(false);
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center p-5">
      <div className="w-full max-w-2xl bg-gray-800/50 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-gray-700 animate-fade-in">
        <h1 className="text-3xl font-bold text-white text-center mb-8">
          Trading Strategy Settings ⚙️
        </h1>

        {/* FORM START */}
        <form onSubmit={handleSubmit}>
          {/* SYMBOL FIELD */}
          <div className="mb-6">
            <label className="text-gray-300 mb-1 font-medium">Symbol</label>
            <input
              type="text"
              required
              name="Symbol"
              value={form.Symbol}
              onChange={handleChange}
              placeholder="Enter trading symbol (e.g. XPLUSDT)"
              className="bg-gray-900/70 border border-gray-700 text-white px-3 py-2 rounded-xl 
              focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-all hover:border-yellow-400 w-full"
            />
          </div>

          {/* HIGHER SECTION */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-blue-400 mb-4 border-b border-gray-600 pb-2">
              Higher Breakout Settings 🔼
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                "HigherBuyTrigger",
                "HigherBuyValue",
                "HigherSellValue",
                "HigherStopLoss",
                "HigherQuantity",
              ].map((key) => (
                <div key={key} className="flex flex-col">
                  <label className="text-gray-300 mb-1 font-medium">
                    {key}
                  </label>
                  <input
                    type="number"
                    required
                    name={key}
                    value={form[key]}
                    onChange={handleChange}
                    className="bg-gray-900/70 border border-gray-700 text-white px-3 py-2 rounded-xl 
                    focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all hover:border-blue-400"
                  />
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-green-400 mb-4 border-b border-gray-600 pb-2">
              Lower Reversal Settings 🔽
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                "LowerBuyTrigger",
                "LowerBuyValue",
                "LowerSellValue",
                "LowerStopLoss",
                "LowerQuantity",
              ].map((key) => (
                <div key={key} className="flex flex-col">
                  <label className="text-gray-300 mb-1 font-medium">
                    {key}
                  </label>
                  <input
                    type="number"
                    required
                    name={key}
                    value={form[key]}
                    onChange={handleChange}
                    className="bg-gray-900/70 border border-gray-700 text-white px-3 py-2 rounded-xl 
                    focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all hover:border-blue-400"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className={`
              w-full mt-8 rounded-xl py-3 font-semibold text-white transition-all 
              shadow-lg hover:shadow-xl 
              ${loading
                ? "bg-gray-600 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 active:scale-95"
              }
            `}
          >
            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Saving....
              </div>
            ) : (
              "Save Settings"
            )}
          </button>
        </form>
        <SymbolsList />
      </div>
    </div>
  );
}
