import "./notifyForm.css";

const NotifyForm = () => {
  return (
    <form action="" className="form" data-form noValidate>
      <div className="form__field" data-form-field>
        <input
          type="email"
          name="email"
          className="form__input"
          data-email-input
          placeholder="Your email address..."
          required
          aria-label="Your email address"
          aria-describedby="email-error"
          aria-invalid="false"
        />

        <p id="email-error" className="form__error-msg" data-error-msg aria-live="polite" aria-atomic="true"></p>
      </div>

      <button type="submit" className="form__submit-btn">
        Notify Me
      </button>
    </form>
  );
};

export default NotifyForm;
