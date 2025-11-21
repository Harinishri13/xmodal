import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone: "",
    dob: "",
  });
  const [errorMessage, setErrorMessage] = useState(""); // For inline message

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        isModalOpen &&
        event.target.classList.contains("modal") &&
        !event.target.closest(".modal-content")
      ) {
        setIsModalOpen(false);
        resetForm();
        setErrorMessage("");
      }
    };
    window.addEventListener("click", handleClickOutside);
    return () => window.removeEventListener("click", handleClickOutside);
  }, [isModalOpen]);

  const resetForm = () => {
    setFormData({ username: "", email: "", phone: "", dob: "" });
    setErrorMessage("");
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    setErrorMessage(""); // Clear message when user types
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { username, email, phone, dob } = formData;

    // Check for empty fields first
    if (!username || !email || !phone || !dob) {
      setErrorMessage("Please fill all the fields.");
      return;
    }

    // Email validation
    if (!email.includes("@")) {
      alert("Invalid email. Please check your email address.");
      return;
    }

    // Phone validation
    if (!/^\d{10}$/.test(phone)) {
      alert("Invalid phone number. Please enter a 10-digit phone number.");
      return;
    }

    // DOB validation
    if (new Date(dob) > new Date()) {
      alert("Invalid date of birth. Please select a valid date.");
      return;
    }

    // All validations passed
    setIsModalOpen(false);
    resetForm();
  };

  return (
    <div className="App">
      {!isModalOpen && (
        <button onClick={() => setIsModalOpen(true)}>Open Form</button>
      )}

      {isModalOpen && (
        <div className="modal">
          <div className="modal-content">
            <h2>Fill the Form</h2>
            <form onSubmit={handleSubmit}>
              <div>
                <label htmlFor="username">Username:</label>
                <input
                  id="username"
                  type="text"
                  value={formData.username}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label htmlFor="email">Email:</label>
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label htmlFor="phone">Phone Number:</label>
                <input
                  id="phone"
                  type="text"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label htmlFor="dob">Date of Birth:</label>
                <input
                  id="dob"
                  type="date"
                  value={formData.dob}
                  onChange={handleChange}
                />
              </div>

              {/* Inline informational message */}
              {errorMessage && (
                <p style={{ color: "red", marginTop: "5px" }}>{errorMessage}</p>
              )}

              <button type="submit" className="submit-button">
                Submit
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
