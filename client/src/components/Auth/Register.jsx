import "./Auth.css";
import { useForm } from "react-hook-form";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
const Register = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const submitCall = async (data) => {
    // console.log(data);
    try {
      const response = await axios.post(
        "http://localhost:3000/api/auth/register",
        data
      );
      if (response.status == 201) {
        alert("Registration Sucessfull!");
        navigate("/login");
      }
    } catch (error) {
      console.log(error);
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
          <h2 className="authTitle">Create an Account</h2>
          <div className="inputGroup">
            <label htmlFor="name" className="label">
              Full Name
            </label>
            <input
              type="text"
              id="name"
              {...register("name", {
                required: "Name is reqired",
                minLength: {
                  value: 3,
                  message: "Name must be at least 3 characters",
                },
              })}
              className="input"
            />
            {errors.name && <div className="error">{errors.name.message}</div>}
          </div>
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
            {errors.name && <div className="error">{errors.email.message}</div>}
          </div>
          <div className="inputGroup">
            <label htmlFor="mobile" className="label">
              Mobile
            </label>
            <input
              type="text"
              id="mobile"
              {...register("mobile", {
                required: "Mobile number is required",
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: "Mobile number must be 10 digits",
                },
              })}
              className="input"
            />
            {errors.mobile && (
              <div className="error">{errors.mobile.message}</div>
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
            Register
          </button>
          <p className="toggleText">
            Already have an account?
            <Link to="/login" className="toggleLink">
              Login
            </Link>
          </p>
        </form>
      </div>
    </>
  );
};
export default Register;
