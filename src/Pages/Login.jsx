import { loginUser } from "../services/authService";
import { useAuth } from "../context/authContextValue";
import "../css/Login.css";
import { useForm } from "react-hook-form";

function Login() {
  const { login } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await loginUser(data);

      console.log(response);

      localStorage.setItem("token", response.access_token);

      login({
        email: data.email,
      });
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="login-container">
      <div className="overlay"></div>

      <div className="login-card-container">
        <form className="login-card" onSubmit={handleSubmit(onSubmit)}>
          <h2>Welcome Back 👋</h2>
          <p className="subtitle">Login to continue</p>

          <label>
            Email
            <input
              type="email"
              placeholder="Enter your email"
              {...register("email", { required: true })}
            />
          </label>

          {errors.email && (
            <span className="error">Email is required</span>
          )}

          <label>
            Password
            <input
              type="password"
              placeholder="Enter your password"
              {...register("password", { required: true })}
            />
          </label>

          {errors.password && (
            <span className="error">Password is required</span>
          )}

          <div className="remember-me">
            <div>
              <input type="checkbox" id="remember" />
              <label htmlFor="remember">Remember me</label>
            </div>

            <a href="#">Forgot Password?</a>
          </div>

          <button className="btn" type="submit">
            Login
          </button>

          <div className="divider">
            <span>OR</span>
          </div>

          <div className="google">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Google_%22G%22_Logo.svg/1200px-Google_%22G%22_Logo.svg.png"
              alt="Google"
            />
            <span>Continue with Google</span>
          </div>

          <div className="signup">
            Don't have an account?
            <a href="#"> Sign Up</a>
          </div>
        </form>
      </div>

      <div className="For-background">
        <div className="content">
          <h1>Empty Space</h1>

          <p>
            Find your dream property with ease. Buy, Rent and Explore thousands
            of verified homes with a modern real estate experience.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;