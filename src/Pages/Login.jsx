import { loginUser } from "../services/authService";
import { useAuth } from "../context/authContextValue";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setFormError("");
    setIsSubmitting(true);

    try {
      const response = await loginUser(data);

      localStorage.setItem("token", response.access_token);

      login({
        email: data.email,
      });
      navigate("/", { replace: true });
    } catch (error) {
      console.error("Login failed:", error);
      setFormError("We couldn't sign you in. Check your details and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <main className="auth-page">
      <section className="auth-story">
        <span className="auth-kicker">A little closer to home</span>
        <h1>Good spaces.<br /><em>Good beginnings.</em></h1>
        <p>Find a home that feels right, with a calmer and clearer way to search.</p>
        <div className="auth-story-note"><span>01</span> Thoughtful homes, chosen for real life</div>
      </section>

      <div className="auth-form-wrap">
        <form className="auth-card" onSubmit={handleSubmit(onSubmit)}>
          <span className="form-eyebrow">Welcome back</span>
          <h2>Sign in to EmptySpace</h2>
          <p className="auth-subtitle">Pick up where your next chapter begins.</p>

          <label className="form-field">
            <span>Email address</span>
            <input
              type="email"
              placeholder="you@example.com"
              {...register("email", { required: true })}
            />
          </label>

          {errors.email && (
            <span className="form-error">Please enter your email address.</span>
          )}

          <label className="form-field">
            <span>Password</span>
            <input
              type="password"
              placeholder="Enter your password"
              {...register("password", { required: true })}
            />
          </label>

          {errors.password && (
            <span className="form-error">Please enter your password.</span>
          )}

          {formError && <p className="form-error" role="alert">{formError}</p>}
          <button className="auth-submit" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Signing in..." : "Sign in"} <span aria-hidden="true">↗</span>
          </button>
          <p className="auth-switch">
            New to EmptySpace? <Link to="/signup">Create an account</Link>
          </p>
        </form>
      </div>
    </main>
  );
}

export default Login;