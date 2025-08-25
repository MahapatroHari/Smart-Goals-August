"use client";
import styles from "./BasicForm.module.scss";
import { useState } from "react";
import InputV1 from "./parts/InputV1/InputV1";
import ButtonV1 from "./parts/InputV1/ButtonV1";

export default function BasicForm() {
  const [firstName, setFirstName] = useState("");
  const [firstNameError, setFirstNameError] = useState("");
  const [lastName, setLastName] = useState("");
  const [lastNameError, setLastNameError] = useState("");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [apiError, setApiError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Reset messages
    setSuccessMessage("");
    setApiError("");

    if (firstName.trim() === "") {
      setFirstNameError("First Name is required");
      return;
    } else if (firstName.trim().length < 3) {
      setFirstNameError("First Name must be at least 3 characters");
      return;
    } else {
      setFirstNameError("");
    }

    if (lastName.trim() === "") {
      setLastNameError("Last Name is required");
      return;
    } else if (lastName.trim().length < 3) {
      setLastNameError("Last Name must be at least 3 characters");
      return;
    } else {
      setLastNameError("");
    }

    // Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.trim() === "") {
      setEmailError("Email is required");
      return;
    } else if (!emailRegex.test(email)) {
      setEmailError("Invalid email format");
      return;
    } else {
      setEmailError("");
    }

    // API call
    try {
      setLoading(true);

      // 1. Create Candidate post
      const createRes = await fetch(
        "https://harishankarkp.free.nf/wp-json/wp/v2/candidates",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization:
              "Basic " + btoa("mahapatrohari:ev6R Yv2v OYO8 HTtL MHMK BYJU"),
          },
          body: JSON.stringify({
            title: `${firstName} ${lastName}`,
            status: "publish",
          }), 
        }
      );

      const newPost = await createRes.json();

      if (!createRes.ok) {
        setApiError(newPost.message || "Failed to create candidate");
        return;
      }

      // 2. Update ACF fields
      const acfRes = await fetch(
        `https://harishankarkp.free.nf/wp-json/acf/v3/candidates/${newPost.id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization:
              "Basic " + btoa("mahapatrohari:ev6R Yv2v OYO8 HTtL MHMK BYJU"),
          },
          body: JSON.stringify({
            fields: {
              first_name: firstName,
              last_name: lastName,
              email: email,
            },
          }),
        }
      );

      const acfResult = await acfRes.json();

      if (acfRes.ok) {
        setSuccessMessage("Candidate saved successfully!");
        setFirstName("");
        setLastName("");
        setEmail("");
      } else {
        setApiError(acfResult.message || "Failed to save");
      }
    } catch (err) {
      setApiError("Unable to reach server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className={styles.formContainer}>
        <h1 className={styles.formTitle}>Basic Form</h1>
        <form onSubmit={handleSubmit}>
          <InputV1
            label="First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            error={firstNameError}
          />

          <InputV1
            label="Last Name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            error={lastNameError}
          />

          <InputV1
            label="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={emailError}
          />

          <div className={styles.buttonWrapper}>
            <ButtonV1
              label={loading ? "Submitting..." : "Submit"}
              type="submit"
              additionalClassName={styles.submitButton}
            />
          </div>
        </form>

        {/* Messages below form */}
        {successMessage && <p style={{ color: "green" }}>{successMessage}</p>}
        {apiError && <p style={{ color: "red" }}>{apiError}</p>}
      </div>
    </div>
  );
}
