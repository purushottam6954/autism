import React, { useState } from "react";

function AutismImageScreening() {
  const [result, setResult] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [loading, setLoading] = useState(false);

  // Image preview on selection
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    }
  };

  // Submit to backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const file = document.querySelector("#imageInput").files[0];
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error("Error:", error);
      alert("Backend se connect nahi ho paaya!");
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2>🧠 Autism Risk Screening (Image Based)</h2>

      <form onSubmit={handleSubmit} style={{ marginTop: "10px" }}>
        <input
          type="file"
          id="imageInput"
          accept="image/*"
          required
          onChange={handleFileChange}
        />
        <br />
        {imagePreview && (
          <img
            src={imagePreview}
            alt="Preview"
            width="250px"
            style={{ marginTop: "10px", borderRadius: "10px" }}
          />
        )}
        <br />
        <button
          type="submit"
          style={{
            marginTop: "10px",
            padding: "10px 20px",
            backgroundColor: "#007bff",
            color: "#fff",
            borderRadius: "6px",
            border: "none",
            cursor: "pointer",
          }}
        >
          Predict
        </button>
      </form>

      {loading && <p>🔄 Analyzing image…</p>}

      {result && (
        <div style={{ marginTop: "20px" }}>
          <h3>📊 Result</h3>
          <p><strong>Risk Label:</strong> {result.risk_label}</p>
          <p><strong>Risk Score:</strong> {result.risk_score}</p>
          <p style={{ fontSize: "12px", color: "red" }}>
            ⚠ {result.note}
          </p>
        </div>
      )}
    </div>
  );
}

export default AutismImageScreening;
