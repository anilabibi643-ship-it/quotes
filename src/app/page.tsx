"use client";

import { useState } from "react";

type Quote = {
  id: number;
  text: string;
  author: string;
};

const QUOTES: Quote[] = [
  { id: 1, text: "The best way to get started is to quit talking and begin doing.", author: "Walt Disney" },
  { id: 2, text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
  { id: 3, text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
  { id: 4, text: "Your time is limited, don’t waste it living someone else’s life.", author: "Steve Jobs" },
  { id: 5, text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
];

export default function QuotesApp() {
  const [current, setCurrent] = useState<Quote>(QUOTES[0]);
  const [favorites, setFavorites] = useState<Quote[]>([]);

  function newQuote() {
    const random = QUOTES[Math.floor(Math.random() * QUOTES.length)];
    setCurrent(random);
  }

  function toggleFavorite(quote: Quote) {
    if (favorites.find((q) => q.id === quote.id)) {
      setFavorites(favorites.filter((q) => q.id !== quote.id));
    } else {
      setFavorites([...favorites, quote]);
    }
  }

  return (
    <main
      style={{
        fontFamily: "Arial, sans-serif",
        minHeight: "100vh",
        background: "#f0f9ff",
        padding: 30,
      }}
    >
      <header
        style={{
          textAlign: "center",
          padding: 16,
          border: "3px solid #2563eb",
          borderRadius: 12,
          background: "white",
          marginBottom: 20,
        }}
      >
        <h1 style={{ margin: 0, fontSize: 32, fontWeight: "bold", color: "#1e3a8a" }}>
          💡 Quotes App
        </h1>
        <p style={{ color: "#374151" }}>Get inspired with random quotes</p>
      </header>

      <section
        style={{
          maxWidth: 600,
          margin: "0 auto",
          padding: 20,
          background: "white",
          border: "2px solid #93c5fd",
          borderRadius: 12,
          textAlign: "center",
        }}
      >
        <blockquote
          style={{
            fontSize: 20,
            fontStyle: "italic",
            marginBottom: 12,
            color: "#111827",
          }}
        >
          “{current.text}”
        </blockquote>
        <div style={{ marginBottom: 16, fontWeight: "bold", color: "#1e3a8a" }}>
          — {current.author}
        </div>

        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <button
            onClick={newQuote}
            style={btnStyle}
          >
            🔄 New Quote
          </button>
          <button
            onClick={() => toggleFavorite(current)}
            style={{
              ...btnStyle,
              background: favorites.find((q) => q.id === current.id)
                ? "#ef4444"
                : "#16a34a",
            }}
          >
            {favorites.find((q) => q.id === current.id) ? "❤️ Remove Favorite" : "🤍 Add Favorite"}
          </button>
        </div>
      </section>

      {/* Favorites List */}
      <aside
        style={{
          maxWidth: 600,
          margin: "20px auto 0",
          padding: 16,
          background: "white",
          border: "2px solid #93c5fd",
          borderRadius: 12,
        }}
      >
        <h3 style={{ marginTop: 0, color: "#1e3a8a" }}>⭐ Favorites</h3>
        {favorites.length === 0 ? (
          <p style={{ color: "#6b7280" }}>No favorites yet.</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {favorites.map((q) => (
              <li key={q.id} style={{ marginBottom: 10 }}>
                <span style={{ fontStyle: "italic" }}>“{q.text}”</span> — <strong>{q.author}</strong>
              </li>
            ))}
          </ul>
        )}
      </aside>
    </main>
  );
}

const btnStyle: React.CSSProperties = {
  padding: "10px 16px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: 8,
  cursor: "pointer",
  fontWeight: "bold",
  fontSize: 15,
};
