import { useId, useState } from "react";
import {
  PiEye,
  PiEyeSlash,
  PiLockKey,
} from "react-icons/pi";

function PasswordInput({ label, placeholder, autoComplete, registration, error }) {
  const [visible, setVisible] = useState(false);
  const inputId = useId();

  return (
    <div className="form-field">
      <label className="form-label" htmlFor={inputId}>
        {label}
      </label>
      <div className={`input-wrap input-wrap--password${error ? " has-error" : ""}`}>
        <PiLockKey aria-hidden="true" />
        <input
          id={inputId}
          type={visible ? "text" : "password"}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={error ? "true" : "false"}
          {...registration}
        />
        <button
          type="button"
          className="password-toggle"
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          onClick={() => setVisible((value) => !value)}
        >
          {visible ? <PiEyeSlash aria-hidden="true" /> : <PiEye aria-hidden="true" />}
        </button>
      </div>
      {error && (
        <span className="form-error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}

export default PasswordInput;
