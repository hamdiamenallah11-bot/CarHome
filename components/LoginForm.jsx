"use client";

import Link from "next/link";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter }from "next/navigation";


export default function LoginForm() {

  const[email, setEmail] = useState("");
  const[password, setPassword] = useState("");
  const[error, setError] = useState("");

  

  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if(res.error) {
        setError("Invalid email or password");
        return;
      }

      router.replace("/main");
    } catch (error) {
        console.log("An error occurred while logging in user", error);
    }
  }

  return (
    <div>
      <div className="bg-white dark:bg-black border border-gray-300 dark:border-gray-700 rounded-lg p-6 max-w-md mx-auto mt-10 shadow-md">
        <h1 className="text-2xl font-bold text-black dark:text-white items-center mb-4">Login</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input onChange={(e) => setEmail(e.target.value)} type="text" placeholder="Email"/>
          <input onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password"/>
          <button className="bg-blue-600 text-white font-bold cursor-pointer py-3 rounded-2xl">Login</button>
          {error && <div className="text-red-500">{error}</div>}
          <Link href="/register">Don't have an account? <span className="underline">Register</span></Link>
        </form>
      </div>
    </div>
  )
}