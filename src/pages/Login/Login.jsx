import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import {
  PiArrowRight,
  PiEnvelopeSimple,
  PiHeart,
  PiSealCheck,
  PiWarningCircle,
} from "react-icons/pi";
import { loginUser } from "../../services/authService";
import { useAuth } from "../../context/authContextValue";
import PasswordInput from "../../components/PasswordInput/PasswordInput";
import useReveal from "../../hooks/useReveal";
import { lounge as authImage } from "../../assets/images";

function Login() {
  useReveal("login");
  const auth = useAuth();
  const navigate = useNavigate();
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ mode: "onTouched" });

  const onSubmit = async (data) => {
    setFormError("");
    setIsSubmitting(true);

    const email = data.email.trim();

    try {
      const response = await loginUser({ email, password: data.password });
      const token = response?.access_token;
      if (token) {
        localStorage.setItem("token", token);
      }
      auth?.login?.({
        email,
        name: response?.name || response?.full_name || email.split("@")[0],
      });
      navigate("/", { replace: true });
    } catch (error) {
      console.warn("Login failed:", error?.message || error);
      const detail = error?.response?.data?.detail;
      if (!error?.response) {
        setFormError(
          "We can't reach the server right now. Please try again in a moment or make sure the EmptySpace API is running."
        );
      } else if (typeof detail === "string") {
        setFormError(detail);
      } else {
        setFormError("We couldn't sign you in. Check your email and password and try again.");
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
            <span className="eyebrow eyebrow--light">A little closer to home</span>
            <h1>
              Good spaces.
              <br />
              <span>Good beginnings.</span>
            </h1>
            <p>
              Pick up where your search left off and keep your shortlist close,
              wherever you are.
            </p>
          </div>

          <ul className="auth-points">
            <li>
              <PiSealCheck aria-hidden="true" /> Verified listings with honest details
            </li>
            <li>
              <PiHeart aria-hidden="true" /> Your shortlist stays saved on this device
            </li>
          </ul>
        </div>
      </section>

      <section className="auth-panel">
        <form className="auth-card" onSubmit={handleSubmit(onSubmit)} noValidate>
          <span className="eyebrow">Welcome back</span>
          <h2>Sign in to EmptySpace</h2>
          <p className="auth-subtitle">Enter your details to continue your home journey.</p>

          <div className="form-field">
            <label className="form-label" htmlFor="login-email">
              Email address
            </label>
            <div className={`input-wrap${errors.email ? " has-error" : ""}`}>
              <PiEnvelopeSimple aria-hidden="true" />
              <input
                id="login-email"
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

          <PasswordInput
            label="Password"
            placeholder="Enter your password"
            autoComplete="current-password"
            error={errors.password?.message}
            registration={register("password", {
              required: "Please enter your password.",
            })}
          />

          {formError && (
            <p className="form-error form-error--block" role="alert">
              <PiWarningCircle aria-hidden="true" /> <span>{formError}</span>
            </p>
          )}

          <button
            className="btn btn--primary btn--block auth-submit"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Signing in..." : "Sign in"}
            {!isSubmitting && <PiArrowRight aria-hidden="true" />}
          </button>

          <p className="auth-switch">
            New to EmptySpace? <Link to="/signup">Create an account</Link>
          </p>
        </form>
      </section>
    </main>
  );
}

export default Login;
