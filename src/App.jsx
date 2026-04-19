import React, { useState } from "react";
import Webcam from "react-webcam";

function App() {
  const [step, setStep] = useState(1);
  const [income, setIncome] = useState("");
  const [job, setJob] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(3);
    }, 3000);
  };

  return (
    <div style={{ fontFamily: "Arial", textAlign: "center", padding: "30px" }}>
      {/* STEP 1 */}
      {step === 1 && (
        <div style={cardStyle}>
          <h1>SmartLoan AI</h1>
          <p>AI Video-Based Loan Onboarding</p>
          <button style={btnStyle} onClick={() => setStep(2)}>
            Start Video Onboarding
          </button>
        </div>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <div style={cardStyle}>
          <h2>Live AI Video Session</h2>

          <Webcam
            audio={false}
            height={200}
            width={300}
            screenshotFormat="image/jpeg"
          />

          <p style={{ color: "gray" }}>
            AI is analyzing your face, voice, and behavior...
          </p>

          <input
            style={inputStyle}
            type="text"
            placeholder="Enter monthly income"
            value={income}
            onChange={(e) => setIncome(e.target.value)}
          />

          <input
            style={inputStyle}
            type="text"
            placeholder="Enter your job"
            value={job}
            onChange={(e) => setJob(e.target.value)}
          />

          <button style={btnStyle} onClick={handleSubmit}>
            Submit
          </button>
        </div>
      )}

      {/* LOADING */}
      {loading && (
        <div style={cardStyle}>
          <h2>Processing...</h2>
          <p>Analyzing risk, verifying identity, generating offer...</p>
        </div>
      )}

      {/* STEP 3 */}
      {step === 3 && (
        <div style={cardStyle}>
          <h2>✅ Loan Approved</h2>
          <p>
            <b>Loan Amount:</b> ₹2,00,000
          </p>
          <p>
            <b>Interest Rate:</b> 12%
          </p>
          <p>
            <b>EMI:</b> ₹5,000/month
          </p>

          <p style={{ color: "green" }}>Trust Score: 82% (Low Risk)</p>
        </div>
      )}
    </div>
  );
}

const cardStyle = {
  background: "#f9f9f9",
  padding: "20px",
  borderRadius: "10px",
  width: "350px",
  margin: "auto",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
};

const btnStyle = {
  padding: "10px 20px",
  background: "#007bff",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  marginTop: "10px",
};

const inputStyle = {
  display: "block",
  margin: "10px auto",
  padding: "8px",
  width: "80%",
};

export default App;
