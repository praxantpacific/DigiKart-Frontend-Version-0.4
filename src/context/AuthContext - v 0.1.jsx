import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

// Create Context
const AuthContext = createContext();

// Custom hook for consuming context
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  // Load user from localStorage on mount
  useEffect(() => {
    const storedData = localStorage.getItem("userInfo");
    if (storedData) {
      const parsed = JSON.parse(storedData);
      setUser(parsed.user);
      setToken(parsed.token);
    }
    setLoading(false);
  }, []);

  // Login function
  const login = async (email, password) => {
    const { data } = await axios.post("http://localhost:5000/api/users/login", { email, password });
    localStorage.setItem("userInfo", JSON.stringify(data));
    setUser(data.user);
    setToken(data.token);
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem("userInfo");
    setUser(null);
    setToken(null);
    navigate("/login");
  };

  // Optional: Refresh token logic can go here if your backend supports it
  // e.g., setInterval to call /api/users/refresh-token

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};