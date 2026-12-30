import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import {
  PiArrowRight,
  PiCheckCircle,
  PiEnvelopeSimple,
  PiPhone,
  PiSparkle,
  PiUser,
  PiWarningCircle,
} from "react-icons/pi";
import { registerUser } from "../../services/authService";
import PasswordInput from "../../components/PasswordInput/PasswordInput";
import useReveal from "../../hooks/useReveal";
import { catVilla as authImage } from "../../assets/images";

function Signup() {
  useReveal("signup");
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm({ mode: "onTouched" });

  const onSubmit = async (data) => {
    setFormError("");
    setFormSuccess("");
    setIsSubmitting(true);

    try {
      await registerUser({
        name: data.name.trim(),
        email: data.email.trim(),
        phone: data.phone.trim(),
        password: data.password,
      });
      setFormSuccess("Your account is ready.");
      reset();
    } catch (error) {
      console.warn("Account registration failed:", error?.message || error);
      const detail = error?.response?.data?.detail;
      if (!error?.response) {
        setFormError(
          "We can't reach the server right now. Please try again in a moment or make sure the EmptySpace API is running."
        );
      } else if (typeof detail === "string") {
        setFormError(detail);
      } else {
        setFormError("We couldn't create your account. Please check your details and try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-visual" style={{ backgroundImage: `url(${authImage})` }}>
        <span className="auth-visual__shade" aria-hidden="true" />
        <div className="auth-visual__content">
          <Link to="/" className="brand" aria-label="EmptySpace — home">
            <span className="brand-mark" aria-hidden="true">
              E
            </span>
            <span className="brand-wordmark">
              Empty<span>Space</span>
            </span>
          </Link>

          <div className="auth-visual__copy">
            <span className="eyebrow eyebrow--light">Your next chapter</span>
            <h1>
              Make room for
              <br />
              <span>what matters.</span>
            </h1>
            <p>
              Save the places you love and make your home search feel like
              yours — calm, clear and on your terms.
            </p>
          </div>

          <ul className="auth-points">
            <li>
              <PiSparkle aria-hidden="true" /> Shortlist homes and revisit them anytime
            </li>
            <li>
              <PiCheckCircle aria-hidden="true" /> Hear about matching listings first
            </li>
          </ul>
        </div>
      </section>

      <section className="auth-panel">
        <form className="auth-card" onSubmit={handleSubmit(onSubmit)} noValidate>
          <span className="eyebrow">Start fresh</span>
          <h2>Create your account</h2>
          <p className="auth-subtitle">Join a thoughtful community of home seekers.</p>

          <div className="form-field">
            <label className="form-label" htmlFor="signup-name">
              Full name
            </label>
            <div className={`input-wrap${errors.name ? " has-error" : ""}`}>
              <PiUser aria-hidden="true" />
              <input
                id="signup-name"
                type="text"
                placeholder="Your name"
                autoComplete="name"
                aria-invalid={errors.name ? "true" : "false"}
                {...register("name", {
                  required: "Please enter your name.",
                  minLength: { value: 2, message: "Name looks a little short." },
                })}
              />
            </div>
            {errors.name && (
              <span className="form-error" role="alert">
                {errors.name.message}
              </span>
            )}
          </div>

          <div className="form-row">
            <div className="form-field">
              <label className="form-label" htmlFor="signup-email">
                Email address
              </label>
              <div className={`input-wrap${errors.email ? " has-error" : ""}`}>
                <PiEnvelopeSimple aria-hidden="true" />
                <input
                  id="signup-email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  aria-invalid={errors.email ? "true" : "false"}
                  {...register("email", {
                    required: "Please enter your email address.",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Enter a valid email address.",
                    },
                  })}
                />
              </div>
              {errors.email && (
                <span className="form-error" role="alert">
                  {errors.email.message}
                </span>
              )}
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="signup-phone">
                Phone number
              </label>
              <div className={`input-wrap${errors.phone ? " has-error" : ""}`}>
                <PiPhone aria-hidden="true" />
                <input
                  id="signup-phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  autoComplete="tel"
                  aria-invalid={errors.phone ? "true" : "false"}
                  {...register("phone", {
                    required: "Please enter your phone number.",
                    pattern: {
                      value: /^[+]?[\d][\d\s-]{8,14}$/,
                      message: "Enter a valid phone number.",
                    },
                  })}
                />
              </div>
              {errors.phone && (
                <span className="form-error" role="alert">
                  {errors.phone.message}
                </span>
              )}
            </div>
          </div>

          <PasswordInput
            label="Password"
            placeholder="Create a password (6+ characters)"
            autoComplete="new-password"
            error={errors.password?.message}
            registration={register("password", {
              required: "Please create a password.",
              minLength: { value: 6, message: "Use at least 6 characters." },
            })}
          />
          <PasswordInput
            label="Confirm password"
            placeholder="Re-enter your password"
            autoComplete="new-password"
            error={errors.confirmPassword?.message}
            registration={register("confirmPassword", {
              required: "Please confirm your password.",
              validate: (value) =>
                value === watch("password") || "Passwords do not match.",
            })}
          />

          {formError && (
            <p className="form-error form-error--block" role="alert">
              <PiWarningCircle aria-hidden="true" /> <span>{formError}</span>
            </p>
          )}
          {formSuccess && (
            <p className="form-success" role="status">
              <PiCheckCircle aria-hidden="true" />
              <span>
                {formSuccess} <Link to="/login">Sign in now</Link>
              </span>
            </p>
          )}

          <button
            className="btn btn--primary btn--block auth-submit"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Creating account..." : "Create account"}
            {!isSubmitting && <PiArrowRight aria-hidden="true" />}
          </button>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </form>
      </section>
    </main>
  );
}

export default Signup;
