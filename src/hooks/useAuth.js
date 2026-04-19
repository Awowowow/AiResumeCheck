import axios from "axios";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/const";
import { addUser } from "../utils/userSlice";

const useAuth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (formData) => {
    console.log("HANDLE LOGIN FIRED");
    setLoading(true);
    setError("");
    try {
      const res = await axios.post(BASE_URL + "/login", formData, {
        withCredentials: true,
      });
      console.log("API RESPONSE:", res.data);
      dispatch(addUser(res.data.data));
      navigate("/home");
    } catch (err) {
        console.log("FULL ERROR:", err);
        console.log("RESPONSE:", err?.response);
        console.log("MESSAGE:", err?.response?.data);
        setError(err?.response?.data?.message || "Login failed");      
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async (formData) => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.post(BASE_URL + "/signup", formData, {
        withCredentials: true,
      });
      dispatch(addUser(res.data.data));
      navigate("/home");
    } catch (error) {
      setError(error?.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return { handleLogin, handleSignUp, loading, error };
};

export default useAuth;
