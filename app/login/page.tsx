"use client";

import { useState } from "react";
import { signup, signIn } from "../features/auth/authService";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignUp = async () => {
    alert("working");
    try {
      await signup(email, password);
      alert("Signed successfully");
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleSignin = async () => {
    try {
      await signIn(email, password);
      alert("Login sussessfull");
    } catch (err: any) {
      alert(err.message);
      console.log(err.message);
    }
  };

  return (
    <div className="flex flex-col gap-4 p-10 max-w-sm mx-auto">
      <h1 className="text-xl font-bold">Auth</h1>

      <input
        className="border p-2"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="border p-2"
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleSignUp} className="bg-green-500 text-white p-2">
        Signup
      </button>

      <button onClick={handleSignin} className="bg-green-500 text-white p-2">
        Login
      </button>
    </div>
  );
};

export default LoginPage;
