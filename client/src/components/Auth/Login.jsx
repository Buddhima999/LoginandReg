import "./Auth.css";
import { useForm } from "react-hook-form";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
const Login = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const submitCall = async (data) => {
    console.log(data);
    try {
      const response = await axios.post(
        "http://localhost:3000/api/auth/login",
        data,
        {
          withCredentials: true,
        }
      );
      if (response.status == 200) {
        alert("Login Sucessfull!");
        navigate("/userDetails");
      }
    } catch (error) {
      console.log(error);
      alert(error.response.data.message);
    }
  };
  return (
    <>
      <div className="authContainer">
        <form
          className="authForm"
          onSubmit={handleSubmit(submitCall)}
          autocomplete="off"
        >
          <h2 className="authTitle">Login</h2>

          <div className="inputGroup">
            <label htmlFor="email" className="label">
              Email
            </label>
            <input
              type="email"
              id="email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Invaild email address",
                },
              })}
              className="input"
            />
            {errors.email && (
              <div className="error">{errors.email.message}</div>
            )}
          </div>

          <div className="inputGroup">
            <label htmlFor="password" className="label">
              Password
            </label>
            <input
              type="password"
              id="password"
              className="input"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
            />
            {errors.password && (
              <div className="error">{errors.password.message}</div>
            )}
          </div>
          <button type="submit" className="submitButton">
            Login
          </button>
          <p className="toggleText">
            Already have an account?
            <Link to="/register" className="toggleLink">
              Register
            </Link>
          </p>
        </form>
      </div>
    </>
  );
};
export default Login;
