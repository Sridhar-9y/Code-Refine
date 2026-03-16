import React, { useState } from "react";

function App() {
  const [language, setLanguage] = useState("java");
  const [code, setCode] = useState("");
  const [review, setReview] = useState("");
  const [userScore, setUserScore] = useState(null);
  const [aiScore, setAiScore] = useState(null);
  const [loading, setLoading] = useState(false);

  // 🎯 Score Calculation Logic
  const calculateScore = (codeText) => {
    let score = 50;

    if (codeText.includes("for")) score += 10;
    if (codeText.includes("while")) score += 10;
    if (codeText.includes("if")) score += 10;
    if (codeText.includes("{") && codeText.includes("}")) score += 10;
    if (codeText.length > 120) score += 10;

    return Math.min(score, 100);
  };

  const analyzeCode = async () => {
    if (!code.trim()) return;

    setLoading(true);

    try {
      const response = await fetch("http://localhost:9040/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          language,
          code
        })
      });

      const data = await response.json();

      setReview(data.optimizedCode);

      // 🟠 User Score
      const uScore = calculateScore(code);

      // 🟢 AI Score
      const aScore = calculateScore(data.optimizedCode);

      setUserScore(uScore);
      setAiScore(aScore);

    } catch (error) {
      setReview("Error connecting to backend.");
    }

    setLoading(false);
  };

  // 🎨 Styles
  const containerStyle = {
    minHeight: "100vh",
    padding: "40px",
    background: "linear-gradient(135deg, #2c3e50, #4ca1af)",
    color: "white",
    fontFamily: "Arial"
  };

  const cardStyle = {
    background: "white",
    borderRadius: "15px",
    padding: "30px",
    color: "black",
    boxShadow: "0 10px 30px rgba(0,0,0,0.3)"
  };

  const textareaStyle = {
    width: "100%",
    height: "200px",
    padding: "15px",
    borderRadius: "10px",
    border: "1px solid #ccc",
    fontFamily: "monospace",
    fontSize: "14px"
  };

  const buttonStyle = {
    padding: "12px 25px",
    borderRadius: "8px",
    border: "none",
    background: "#2c3e50",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
    marginTop: "15px"
  };

  const barStyle = {
    background: "#ddd",
    borderRadius: "20px",
    height: "25px",
    marginBottom: "10px"
  };

  const innerBar = {
    height: "25px",
    borderRadius: "20px",
    textAlign: "center",
    color: "white",
    fontWeight: "bold"
  };

  return (
    <div style={containerStyle}>
      <h1>🚀 CodeRefine - AI Code Review</h1>

      <div style={cardStyle}>

        {/* Language Selector */}
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          style={{ padding: "8px", borderRadius: "5px" }}
        >
          <option value="java">Java</option>
          <option value="python">Python</option>
          <option value="c">C</option>
          <option value="cpp">C++</option>
        </select>

        <br /><br />

        {/* Code Input */}
        <textarea
          style={textareaStyle}
          placeholder="Paste your code here..."
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />

        <br />

        <button style={buttonStyle} onClick={analyzeCode}>
          {loading ? "Analyzing..." : "Analyze Code"}
        </button>

        {/* Scores */}
        {userScore !== null && aiScore !== null && (
          <>
            <h3 style={{ marginTop: "30px" }}>
              🟠 User Code Quality: {userScore}%
            </h3>

            <div style={barStyle}>
              <div
                style={{
                  ...innerBar,
                  width: userScore + "%",
                  background: "#ff9800"
                }}
              >
                {userScore}%
              </div>
            </div>

            <h3>
              🟢 AI Improved Quality: {aiScore}%
            </h3>

            <div style={barStyle}>
              <div
                style={{
                  ...innerBar,
                  width: aiScore + "%",
                  background: "#4caf50"
                }}
              >
                {aiScore}%
              </div>
            </div>

            <h3>
              🚀 Improvement:
              <span style={{ color: "green" }}>
                {" "}+{aiScore - userScore}%
              </span>
            </h3>
          </>
        )}

        {/* AI Output */}
        {review && (
          <>
            <h2 style={{ marginTop: "30px" }}>📝 AI Review Output:</h2>
            <div
              style={{
                background: "#f4f4f4",
                padding: "20px",
                borderRadius: "10px",
                whiteSpace: "pre-line",
                lineHeight: "1.6"
              }}
            >
              {review}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
