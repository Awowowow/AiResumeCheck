import React, { useState } from "react";
import { loginStyles } from "./loginStyles";
import LeftPanel from "./LeftPanel";
import LoginForm from "./LoginForm";
import useAuth from "../hooks/useAuth";

const Login = () => {
  const {handleLogin, handleSignUp, loading, error} = useAuth()
  const [isSignIn, setIsSignIn] = useState(true);

  return (
    <>
      <style>{loginStyles}</style>

      <div className="app mesh-bg min-h-screen flex">

        <LeftPanel/>

        <LoginForm 
          isSignIn = {isSignIn}
          setIsSignIn = {setIsSignIn}
          onLogin = {handleLogin}
          onSignUp = {handleSignUp}
          loading = {loading}
          error = {error}
          />
      </div>
    </>
  );
};

export default Login;