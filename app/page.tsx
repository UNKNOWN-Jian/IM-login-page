"use client";

import React, { useState } from "react";

export default function App() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Login attempt with:", formData);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white sm:bg-[#f3f4f6]">
      <div className="w-full max-w-[400px] p-6 sm:p-8 bg-white sm:border sm:border-gray-200 sm:rounded-lg sm:shadow-sm">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <span className="text-[32px] font-bold tracking-tight text-[#ff500a]">
            wattpad
          </span>
        </div>

        <h1 className="mb-6 text-xl font-semibold text-center text-gray-800">
          Log in to Wattpad
        </h1>

        {/* Social Login Buttons */}
        <div className="space-y-3">
          <button
            className="flex items-center justify-center w-full px-4 py-[10px] space-x-3 text-sm font-medium text-gray-700 transition-colors bg-white border border-gray-300 rounded hover:bg-gray-50"
            type="button"
          >
            {/* Google SVG Icon */}
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            <span>Log in with Google</span>
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-grow border-t border-gray-200"></div>
          <span className="px-4 text-sm text-gray-500 bg-white">or</span>
          <div className="flex-grow border-t border-gray-200"></div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="sr-only" htmlFor="username">
              Username or Email
            </label>
            <input
              id="username"
              name="username"
              type="text"
              required
              className="w-full px-3 py-[10px] text-sm text-gray-900 placeholder-gray-500 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#ff500a] focus:border-[#ff500a] transition-shadow"
              placeholder="Username or Email"
              value={formData.username}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="sr-only" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="w-full px-3 py-[10px] text-sm text-gray-900 placeholder-gray-500 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#ff500a] focus:border-[#ff500a] transition-shadow"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            className="w-full px-4 py-[10px] text-sm font-semibold text-white transition-colors bg-[#ff500a] rounded hover:bg-[#e64809] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#ff500a]"
          >
            Log in
          </button>
        </form>

        {/* Help Links */}
        <div className="mt-6 text-center">
          <a
            href="#"
            className="text-sm text-gray-600 hover:text-gray-900 hover:underline"
          >
            Forgot password?
          </a>
        </div>

        <div className="pt-6 mt-6 border-t border-gray-200">
          <p className="text-sm text-center text-gray-600">
            Don&apos;t have an account?{" "}
            <a
              href="#"
              className="font-semibold text-[#ff500a] hover:text-[#e64809] hover:underline"
            >
              Sign up
            </a>
          </p>
        </div>
      </div>

      {/* Footer minimal links typically found on standard login pages */}
      <div className="hidden sm:block mt-8 text-xs text-gray-500 space-x-4">
        <a href="#" className="hover:underline">
          Terms
        </a>
        <a href="#" className="hover:underline">
          Privacy
        </a>
        <a href="#" className="hover:underline">
          Help
        </a>
      </div>
    </div>
  );
}
