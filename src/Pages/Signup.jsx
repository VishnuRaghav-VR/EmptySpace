import { useState } from "react";
import { Link } from "react-router-dom";
import { registerUser } from "../services/authService";

function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    setFormSuccess("");

    if (formData.password !== formData.confirmPassword) {
      setFormError("Your passwords do not match. Please try again.");
      return;
    }

    setIsSubmitting(true);

    try {
      const accountDetails = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
      };
      await registerUser(accountDetails);
      setFormSuccess("Your account is ready. Sign in to continue.");
      setFormData({
        name: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
      });
    } catch (error) {
      console.error("Account registration failed:", error);
      const detail = error.response?.data?.detail;
      setFormError(
        typeof detail === "string"
          ? detail
          : "We couldn't create your account. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-story">
        <span className="auth-kicker">Your next chapter</span>
        <h1>Make room for<br /><em>what matters.</em></h1>
        <p>Save the places you love and make your home search feel like yours.</p>
        <div className="auth-story-note"><span>02</span> A more personal property journey</div>
      </section>

      <div className="auth-form-wrap">
        <form className="auth-card" onSubmit={handleSubmit}>
          <span className="form-eyebrow">Start fresh</span>
          <h2>Create your account</h2>
          <p className="auth-subtitle">Join a thoughtful community of home seekers.</p>

          <label className="form-field">
            <span>Full name</span>
            <input type="text" name="name" placeholder="Your name" value={formData.name} onChange={handleChange} required />
          </label>

          <label className="form-field">
            <span>Email address</span>
            <input type="email" name="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} required />
          </label>

          <label className="form-field">
            <span>Phone number</span>
            <input type="tel" name="phone" placeholder="+91 98765 43210" value={formData.phone} onChange={handleChange} required />
          </label>

          <div className="form-field-pair">
            <label className="form-field">
              <span>Password</span>
              <input type="password" name="password" placeholder="Create password" value={formData.password} onChange={handleChange} required />
            </label>
            <label className="form-field">
              <span>Confirm password</span>
              <input type="password" name="confirmPassword" placeholder="Repeat password" value={formData.confirmPassword} onChange={handleChange} required />
            </label>
          </div>

          {formError && <p className="form-error" role="alert">{formError}</p>}
          {formSuccess && <p className="form-success" role="status">{formSuccess}</p>}
          <button className="auth-submit" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Creating account..." : "Create account"} <span aria-hidden="true">↗</span>
          </button>
          <p className="auth-switch">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </form>
      </div>
    </main>
  );
}

export default Signup;