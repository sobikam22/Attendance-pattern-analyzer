import React, { useState } from "react";

const AUTH_KEY = "attendance_auth";

export function getStoredUser() {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setStoredUser(user) {
  if (user) localStorage.setItem(AUTH_KEY, JSON.stringify(user));
  else localStorage.removeItem(AUTH_KEY);
}

export function getRoleFromEmail(email) {
  if (!email || typeof email !== "string") return null;
  const e = email.trim().toLowerCase();
  if (e.endsWith("@mentor.com")) return "mentor";
  if (e.endsWith("@student.com")) return "student";
  return null;
}

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setError("Please enter your email.");
      return;
    }
    const role = getRoleFromEmail(trimmedEmail);
    if (!role) {
      setError("Email must be name@mentor.com or name@student.com");
      return;
    }
    if (!password || password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    const user = { email: trimmedEmail, role };
    setStoredUser(user);
    onLogin(user);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-gray-800 mb-1 text-center">
          Intelligent Attendance Pattern Analyzer
        </h1>
        <p className="text-gray-500 text-sm text-center mb-6">Sign in to continue</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              className="w-full border border-gray-300 rounded-lg p-2.5 bg-white text-gray-800 placeholder-gray-400"
              placeholder="name@mentor.com or name@student.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              className="w-full border border-gray-300 rounded-lg p-2.5 bg-white text-gray-800"
              placeholder="Min 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              minLength={6}
            />
          </div>
          {error && (
            <p className="text-red-600 text-sm" role="alert">
              {error}
            </p>
          )}
          <button
            type="submit"
            className="w-full py-2.5 rounded-lg font-medium bg-blue-600 text-white hover:bg-blue-700"
          >
            Login
          </button>
        </form>

        <p className="text-xs text-gray-500 mt-4 text-center">
          Mentor: use <strong>@mentor.com</strong> to view, add and update students.
          Student: use <strong>@student.com</strong> to view only.
        </p>
      </div>
    </div>
  );
}

export default Login;
