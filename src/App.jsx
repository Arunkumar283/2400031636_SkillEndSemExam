import React, { useState } from "react";

function App() {
  const [step, setStep] = useState(1);
  const [student, setStudent] = useState({
    name: "",
    email: ""
  });

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Student Registration Form</h1>

      {/* Step 1 */}
      {step === 1 && (
        <div>
          <h2>Step 1: Enter Details</h2>

          <label>Name:</label><br />
          <input
            name="name"
            value={student.name}
            onChange={handleChange}
            placeholder="Enter your name"
          />
          <br /><br />

          <label>Email:</label><br />
          <input
            name="email"
            value={student.email}
            onChange={handleChange}
            placeholder="Enter your email"
          />
          <br /><br />

          <button onClick={() => setStep(2)}>Next</button>
        </div>
      )}

      {/* Step 2 */}
      {step === 2 && (
        <div>
          <h2>Step 2: Summary</h2>

          <p><strong>Name:</strong> {student.name}</p>
          <p><strong>Email:</strong> {student.email}</p>

          <button onClick={() => setStep(1)}>Back</button>
        </div>
      )}
    </div>
  );
}

export default App;
