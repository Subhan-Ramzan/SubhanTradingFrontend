"use client";
import { useEffect, useState } from "react";

export default function SymbolsList() {
  const [configs, setConfigs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  // Fetch symbol list
  useEffect(() => {
    const fetchConfigs = async () => {
      try {
        const res = await fetch("http://localhost:4000/api/config-list");
        const data = await res.json();
        setConfigs(data);
        setLoading(false);
      } catch (err) {
        console.log("Fetch Error:", err);
        setLoading(false);
      }
    };
    fetchConfigs();
  }, []);

  const sendSymbolToBackend = async (symbol) => {
    setSelected(symbol);

    await fetch("http://localhost:4000/api/selected-symbol", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ symbol }),
    });
  };

  if (loading) return <p>Loading symbols...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ marginBottom: "10px" }}>Available Symbols</h2>

      <div
        style={{
          display: "flex",
          gap: "12px",
          flexWrap: "wrap",
          marginTop: "20px"
        }}
      >
        {configs.map((item, index) => {
          const isSelected = selected === item.symbol;

          return (
            <button
              key={index}
              onClick={() => sendSymbolToBackend(item.symbol)}
              style={{
                padding: "12px 24px",
                fontSize: "15px",
                borderRadius: "8px",
                cursor: "pointer",
                border: "none",
                background: isSelected ? "#1db941ff" : "#0d6efd",
                color: "white",
                transform: isSelected ? "scale(1.12)" : "scale(1)",
                transition: "all 0.25s ease"
              }}
            >
              {item.symbol}
            </button>
          );
        })}
      </div>

      {selected && (
        <p style={{ marginTop: "20px", fontWeight: "bold" }}>
          Selected Symbol: {selected}
        </p>
      )}
    </div>
  );
}
