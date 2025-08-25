import React, { useState } from "react";

function App() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    try {
      const response = await fetch(`http://127.0.0.1:8000/search?q=${query}`);
      const data = await response.json();
      setResults(data.results || []);
    } catch (error) {
      console.error("Error fetching search results:", error);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Arial, sans-serif",
        background: "linear-gradient(to right, #667eea, #764ba2)",
        padding: "30px",
      }}
    >
      <h1 style={{ fontSize: "2rem", color: "white", marginBottom: "20px" }}>
        🚀 DSA Problem Search
      </h1>

      <form onSubmit={handleSearch} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search problems..."
          style={{
            padding: "10px",
            width: "280px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            marginRight: "10px",
            fontSize: "16px",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "10px 18px",
            borderRadius: "8px",
            border: "none",
            background: "#ff6b6b",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Search
        </button>
      </form>

      <div style={{ width: "100%", maxWidth: "600px" }}>
        {results.length > 0 ? (
          results.map((problem, index) => (
            <div
              key={index}
              style={{
                marginBottom: "15px",
                padding: "15px",
                borderRadius: "10px",
                background: "white",
                boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
              }}
            >
              <a
                href={problem.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontSize: "18px",
                  fontWeight: "bold",
                  color: "#0077cc",
                  textDecoration: "none",
                }}
              >
                {problem.title}
              </a>
              <p style={{ marginTop: "5px", fontSize: "14px", color: "#555" }}>
                Tags: {problem.tags?.join(", ") || "None"}
              </p>
            </div>
          ))
        ) : (
          query && (
            <p style={{ color: "white", fontSize: "16px" }}>
              No results found for "{query}".
            </p>
          )
        )}
      </div>
    </div>
  );
}

export default App;
