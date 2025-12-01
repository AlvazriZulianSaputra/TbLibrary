"use client";

import Link from "next/link";
import { signIn } from "next-auth/react";
import { redirect } from "next/navigation";

export default function Login() {
  async function handleLogin(formData) {
    const response = await signIn("credentials", {
      redirect: false,
      email: formData.get("email"),
      password: formData.get("password"),
    });

    if (!response.ok) {
      alert("Failed to log in");
      return;
    }
    redirect("/dashboard");
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center p-4"
      style={{
        backgroundImage:
          "url('https://www.upload.ee/image/18777703/BgTb4.jpg')",
      }}
    >

      <form
        action={handleLogin}
        className="bg-white/70 shadow-2xl rounded-2xl p-8 w-full max-w-sm flex flex-col gap-5"
      >

     <img src="https://www.upload.ee/image/18777754/LogoTb.png" alt="LogoTb"className="w-20 h-20 block mx-auto "
    />


        <h1 className="text-2xl font-bold text-center text-blue-700">
          Welcome Back
        </h1>
        <p className="text-center text-gray-500 text-sm">
          Please log in to continue
        </p>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            name="email"
            placeholder="Masukan E-mail"
            className="text-black border border-black rounded-lg p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700">Password</label>
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="text-black border border-black rounded-lg p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            required
          />
        </div>

        <button
          type="submit"
          className="bg-blue-700 text-white py-2 ml-10 mr-10 rounded-lg font-semibold hover:bg-blue-900 transition-all duration-300 "
        >
          Log In
        </button>

        <p className="text-center text-sm text-gray-600">
          Don’t have an account?{" "}
          <Link
            href="/register"
            className="text-blue-600 hover:underline font-medium"
          >
            Create one
          </Link>
        </p>
      </form>
    </div>
  );
}
