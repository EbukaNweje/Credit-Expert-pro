"use client";

import Link from "next/link";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";

// Demo credentials
const DEMO_CREDENTIALS = {
  email: "user@creditexpert.com",
  password: "password123",
};

const Login: React.FC = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setIsLoading(true);

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Validate credentials
    if (
      email === DEMO_CREDENTIALS.email &&
      password === DEMO_CREDENTIALS.password
    ) {
      setSuccess("Login successful! Redirecting...");

      // Store user session (in real app, use proper authentication)
      localStorage.setItem(
        "userSession",
        JSON.stringify({
          email,
          loginTime: new Date().toISOString(),
          rememberMe,
        }),
      );

      // Redirect after 1.5 seconds
      setTimeout(() => {
        router.push("/dashboard");
      }, 1500);
    } else {
      setError("Invalid email or password. Try demo credentials below.");
    }

    setIsLoading(false);
  };

  const fillDemoCredentials = () => {
    setEmail(DEMO_CREDENTIALS.email);
    setPassword(DEMO_CREDENTIALS.password);
    setError("");
    setSuccess("");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden"
      style={{
        backgroundImage: `url('https://i.pinimg.com/1200x/aa/fa/60/aafa6024e986f2491da6db1b2ecb8a05.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/85 via-white/80 to-white/75 pointer-events-none"></div>

      <div className="w-full max-w-md bg-white/95 backdrop-blur rounded-2xl shadow-2xl p-8 relative z-10 border border-[#1E3A8A]/10">
        <h1 className="text-3xl font-extrabold text-center text-[#0F172A]">
          Client Login
        </h1>
        <p className="mt-3 text-center text-[#0F172A]/70">
          Access your credit repair dashboard
        </p>

        {/* Error Message */}
        {error && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
            {error}
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm">
            {success}
          </div>
        )}

        {/* Demo Credentials Box */}
        {/* <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-xs font-semibold text-[#1E3A8A] mb-2">
            📝 Demo Credentials:
          </p>
          <p className="text-xs text-[#0F172A]/70">
            Email:{" "}
            <span className="font-mono font-semibold">
              {DEMO_CREDENTIALS.email}
            </span>
          </p>
          <p className="text-xs text-[#0F172A]/70 mb-2">
            Password: <span className="font-mono font-semibold">••••••••</span>
          </p>
          <button
            type="button"
            onClick={fillDemoCredentials}
            className="w-full py-2 text-xs font-semibold text-[#1E3A8A] bg-blue-100 hover:bg-blue-200 rounded transition-colors"
          >
            Use Demo Credentials
          </button>
        </div> */}

        <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
          {/* Email Field */}
          <div>
            <label className="block text-sm font-medium text-[#0F172A]">
              Email Address
            </label>
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
              className="mt-2 w-full p-3 border rounded-md border-[#1E3A8A]/20 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] bg-white/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              required
            />
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-sm font-medium text-[#0F172A]">
              Password
            </label>
            <div className="relative mt-2">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="• • • • • • •"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
                className="w-full p-3 border rounded-md border-[#1E3A8A]/20 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] bg-white/90 disabled:opacity-50 disabled:cursor-not-allowed pr-10 transition-all"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#0F172A]/60 hover:text-[#0F172A]"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Remember & Forgot */}
          <div className="flex items-center justify-between text-sm">
            <label className="inline-flex items-center gap-2 text-[#0F172A] cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                disabled={isLoading}
                className="w-4 h-4 accent-[#1E3A8A] cursor-pointer disabled:opacity-50"
              />
              Remember me
            </label>
            <Link
              href="/contact"
              className="text-[#1E3A8A] hover:text-[#163468] underline"
            >
              Forgot password?
            </Link>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-2 py-3 rounded-md text-white font-semibold bg-gradient-to-r from-[#1E3A8A] to-[#0F172A] hover:from-[#163468] hover:to-[#0a0e1a] shadow-md hover:shadow-lg transition-all disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isLoading ? "Logging in..." : "Login to Dashboard"}
          </button>

          {/* Links */}
          <p className="text-center text-sm text-[#0F172A]/70 mt-4">
            Don't have an account?{" "}
            <Link
              href="/contact"
              className="text-[#1E3A8A] hover:text-[#163468] underline font-semibold"
            >
              contact support now
            </Link>
          </p>
          <p className="text-center text-sm text-[#0F172A]/60 mt-2">
            <Link
              href="/"
              className="text-[#1E3A8A] hover:text-[#163468] underline"
            >
              ← Back to Home
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
