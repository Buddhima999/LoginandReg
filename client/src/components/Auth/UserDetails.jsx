import { useState } from "react";
import "./Auth.css";
import axios from "axios";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
const UserDetails = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  useEffect(() => {
    fetchUser();
  }, []);
  const fetchUser = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3000/api/auth/getUserDetails",
        { withCredentials: true }
      );
      setUser(response.data);
    } catch (error) {
      console.error("Failed to fetch user:", error);
      navigate("/login"); // optional: redirect if token missing
    }
  };

  const handleLogout = async () => {
    try {
      await axios.post(
        "http://localhost:3000/api/auth/logout",
        {},
        {
          withCredentials: true,
        }
      );
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
      alert("Logout failed.Pleas try again.");
    }
  };
  return (
    <div className="authContainer">
      <div className="authForm">
        <h2 className="authTitle">User Details</h2>
        {user && (
          <>
            <p>
              <strong>Name:</strong>
              {user.name}
            </p>
            <p>
              <strong>Email:</strong>
              {user.email}
            </p>
            <p>
              <strong>Mobile:</strong>
              {user.mobile}
            </p>
            <button className="submitButton" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </div>
  );
};
export default UserDetails;
