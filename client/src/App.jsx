import Login from "./components/Auth/Login";
import Register from "./components/Auth/Register";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UserDetails from "./components/Auth/UserDetails";
function App() {
  return (
    <>
      <Router>
        <div>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/userDetails" element={<UserDetails />} />
          </Routes>
        </div>
      </Router>
    </>
  );
}

export default App;
