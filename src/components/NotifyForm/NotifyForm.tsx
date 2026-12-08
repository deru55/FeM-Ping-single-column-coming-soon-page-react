import { useState } from "react";

import "./notifyForm.css";

const NotifyForm = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);

  const validateEmail = (value: string): string => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const valueTrimmed = value.trim();

    if (valueTrimmed === "") {
      return "Email cannot be empty";
    } else if (!emailRegex.test(valueTrimmed)) {
      return "Please provide a valid email address";
    } else {
      return "";
    }
  };

  const handleFormSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationError = validateEmail(email);

    if (validationError) {
      setError(validationError);
      setHasAttemptedSubmit(true);
      return;
    }

    setEmail("");
    setError("");
    setHasAttemptedSubmit(false);
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const emailValue = e.currentTarget.value;

    setEmail(emailValue);

    if (hasAttemptedSubmit) {
      const validationError = validateEmail(emailValue);

      setError(validationError);
    }
  };

  return (
    <form action="" className="form" onSubmit={handleFormSubmit} noValidate>
      <div className={`form__field ${error ? "form__field--error" : ""}`}>
        <input
          type="email"
          name="email"
          className="form__input"
          placeholder="Your email address..."
          required
          onChange={handleEmailChange}
          value={email}
          aria-label="Your email address"
          aria-describedby="email-error"
          aria-invalid={error ? "true" : "false"}
        />

        <p id="email-error" className="form__error-msg" aria-live="polite" aria-atomic="true">
          {error}
        </p>
      </div>

      <button type="submit" className="form__submit-btn">
        Notify Me
      </button>
    </form>
  );
};

export default NotifyForm;
