import React, { useState } from "react";

function AutismImageScreening() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Handle file selection
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    if (!selectedFile) return;

    // File validation
    if (!["image/jpeg", "image/png"].includes(selectedFile.type)) {
      setError("Only JPG or PNG images are allowed");
      return;
    }

    setError("");
    setFile(selectedFile);
    setImagePreview(URL.createObjectURL(selectedFile));
  };

  // Submit to backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      setError("Please upload an image first");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("http://127.0.0.1:8000/predict/", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Something went wrong");
      } else {
        setResult(data);
      }
    } catch (err) {
      setError("Failed to connect to the backend server");
    }

    setLoading(false);
  };

  return (
 <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-green-100 p-6">
  <div className="bg-white/80 backdrop-blur-lg shadow-2xl rounded-2xl p-6 w-full max-w-xl">
      
      {/* Title */}
      <h2 className="text-3xl font-bold text-center mb-2">
  🧠 Autism Risk Screening
</h2>
<p className="text-center text-gray-500 mb-4">
  AI-powered early screening tool
</p>

      {/* Instructions */}
    <div className="mb-4 bg-blue-50 p-3 rounded-lg text-sm">
        <h4 className="font-semibold">📌 Instructions:</h4>
        <ul className="text-sm list-disc ml-5">
          <li>Upload a clear facial image</li>
          <li>Use JPG or PNG format only</li>
          <li>Ensure proper lighting</li>
          <li>This is a screening tool, not a medical diagnosis</li>
        </ul>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <label className="block border-2 border-dashed border-gray-300 p-6 rounded-lg cursor-pointer hover:border-blue-400 transition">
  <input
    type="file"
    accept="image/*"
    onChange={handleFileChange}
    className="hidden"
  />
  <p className="text-gray-500 text-center">
    📂 Click to upload image
  </p>
</label>

        {imagePreview && (
          <img
            src={imagePreview}
            alt="Preview"
            className="mx-auto mt-4 rounded-xl w-56 shadow"
          />
        )}

        <button
          type="submit"
          className="bg-gradient-to-r from-blue-500 to-blue-700 text-white px-6 py-2 rounded-lg shadow hover:scale-105 transition"
        >
          Predict
        </button>

        <button
          type="button"
          onClick={() => {
            setFile(null);
            setResult(null);
            setImagePreview("");
            setError("");
          }}
          className="bg-gray-400 text-white px-5 py-2 rounded-lg"
        >
          Reset
        </button>
      </form>

      {/* Loading */}
      {loading && (
        <p className="mt-4 text-blue-500 animate-pulse">
          🔄 Analyzing image...
        </p>
      )}

      {/* Error */}
      {error && (
        <p className="mt-4 text-red-500">
          ⚠ {error}
        </p>
      )}

      {/* Result */}
      {result && (
        <div className="mt-6 p-4 rounded-xl shadow bg-white border">
          <h3 className="text-xl font-semibold mb-2">📊 Result</h3>

          <p>
            <strong>Risk:</strong>{" "}
            <span
              className={
                result.risk_label.includes("High")
                  ? "text-red-600 font-bold"
                  : "text-green-600 font-bold"
              }
            >
              {result.risk_label}
            </span>
          </p>

          <p><strong>Score:</strong> {result.risk_score}</p>

          {/* Progress Bar */}
          <div className="mt-3">
         <div className="w-full bg-gray-200 rounded-full h-3">
  <div
    className="bg-blue-500 h-3 rounded-full transition-all duration-500"
    style={{ width: `${result.risk_score * 100}%` }}
  ></div>
</div>
                {Math.round(result.risk_score * 100)}%
              </div>

          {result.confidence && (
            <p><strong>Confidence:</strong> {result.confidence}</p>
          )}

          <p className="text-xs text-red-500 mt-2">
            ⚠ {result.note}
          </p>

          {/* Recommendations */}
          {result.risk_label.includes("High") ? (
            <div className="mt-4 bg-red-50 p-3 rounded text-left">
              <h4 className="font-semibold text-red-600">
                ⚠ Recommended Actions:
              </h4>
              <ul className="text-sm list-disc ml-5">
                <li>Consult a medical specialist</li>
                <li>Start early intervention programs</li>
                <li>Monitor behavioral patterns regularly</li>
              </ul>
            </div>
          ) : (
            <div className="mt-4 bg-green-50 p-3 rounded text-left">
              <h4 className="font-semibold text-green-600">
                ✅ Positive Indicators:
              </h4>
              <ul className="text-sm list-disc ml-5">
                <li>No strong risk indicators detected</li>
                <li>Continue regular observation</li>
              </ul>
            </div>
          )}
        </div>
      )}
   </div>
</div>
);
}

export default AutismImageScreening;