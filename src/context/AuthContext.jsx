// context/AuthContext.js
import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // ✅ FIXED

  // ✅ Load user on app start
  useEffect(() => {
    const storedUser =
      JSON.parse(localStorage.getItem("userInfo")) ||
      JSON.parse(sessionStorage.getItem("userInfo"));

    if (storedUser) {
      setUser(storedUser);

      // 🔥 Attach token globally
      axios.defaults.headers.common["Authorization"] =
        `Bearer ${storedUser.token}`;
    }

    setLoading(false); // ✅ IMPORTANT
  }, []);

  // ===== LOGIN =====
  const login = async (email, password) => {
    setLoading(true);
    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );

      axios.defaults.headers.common["Authorization"] =
        `Bearer ${data.token}`;

      setUser(data);
      setLoading(false);
      return data;
    } catch (err) {
      setLoading(false);
      throw err;
    }
  };

  // ===== SIGNUP =====
  const signup = async ({ name, email, password, promo }) => {
    setLoading(true);
    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/auth/register",
        { name, email, password, promo }
      );

      axios.defaults.headers.common["Authorization"] =
        `Bearer ${data.token}`;

      setUser(data);
      setLoading(false);
      return data;
    } catch (err) {
      setLoading(false);
      throw err.response?.data || { message: "Signup failed" };
    }
  };

  // ===== LOGOUT =====
  const logout = () => {
    setUser(null);

    delete axios.defaults.headers.common["Authorization"];

    localStorage.removeItem("userInfo");
    sessionStorage.removeItem("userInfo");
  };

  // ===== SAVE USER =====
  const saveUser = (userData, remember) => {
    setUser(userData);

    if (remember) {
      localStorage.setItem("userInfo", JSON.stringify(userData));
    } else {
      sessionStorage.setItem("userInfo", JSON.stringify(userData));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        signup,
        logout,
        saveUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);