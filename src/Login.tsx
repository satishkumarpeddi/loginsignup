"use client";

import { useState } from "react";
import { Button } from "./components/ui/button";
import Footer from "./footer";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {}
  );

  const validate = () => {
    const newErrors: { email?: string; password?: string } = {};

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!password.trim()) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password is not strong";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    console.log("Login Successful:", { email, password });
  };

  return (
    <div className="w-screen lg:w-1/2 lg:m-auto h-screen p-5 flex flex-col justify-between gap-4">
      <h1 className="font-bold text-3xl flex justify-center">Login Page</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <div>
          <input
            type="text"
            placeholder="Enter email"
            className={`outline-none p-3 font-bold placeholder:font-bold border-2 rounded-xl w-full ${
              errors.email ? "border-red-500" : ""
            }`}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
          )}
        </div>

        <div>
          <input
            type="password"
            placeholder="Enter password"
            className={`outline-none p-3 font-bold placeholder:font-bold border-2 rounded-xl w-full ${
              errors.password ? "border-red-500" : ""
            }`}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">{errors.password}</p>
          )}
        </div>

        <Button className="cursor-pointer" size="lg" type="submit">
          Sign In
        </Button>
      </form>
      <Footer />
    </div>
  );
};

export default Login;
