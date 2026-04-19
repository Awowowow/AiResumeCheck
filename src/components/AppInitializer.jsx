import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { addUser } from "../utils/userSlice";
import { BASE_URL } from "../utils/const";

const AppInitializer = ({ children }) => {
  const dispatch = useDispatch();
  const user = useSelector((store) => store.user);
  const [checking, setChecking] = useState(!user);

  useEffect(() => {
    if (user) {
        return;
    } 

    axios
      .get(BASE_URL + "/view", { withCredentials: true })
      .then((res) => dispatch(addUser(res.data.data)))
      .catch(() => {})
      .finally (() => setChecking(false));
  }, []);

  if (checking) return null;

  return children;
};

export default AppInitializer;