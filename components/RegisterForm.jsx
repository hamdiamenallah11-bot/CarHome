"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";


export default function RegisterForm() {
  // State variables for form fields and error message
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();



  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!fullName || !email || !password) {
      setError("All fields are required");
      return;
    }
    // Check if user with the same email already exists
    try {
      const responseUserExists = await fetch("/api/userExists-register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      })
      const { user } = await responseUserExists.json();
      if (user) {
        setError("User with this email already exists");
        return;
      }
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName,
          email,
          password 
        }),
      });
      if (response.ok) {
        const form = e.target;
        form.reset();
        router.push("/login");
      } else {
        console.log("#1 Failed to register user");
      }
    } catch (error) {
      console.log("#2 An error occurred while registering user", error);
    }
    
  }
  return (
    <div>
      <div className="bg-white dark:bg-black border border-gray-300 dark:border-gray-700 rounded-lg p-6 max-w-md mx-auto mt-10 shadow-md">
        <h1 className="text-2xl font-bold text-black dark:text-white items-center mb-4">Create Account</h1>
        <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
          <input onChange={(e) => setFullName(e.target.value)} type="text" placeholder="Full Name"/>
          <input onChange={(e) => setEmail(e.target.value)} type="text" placeholder="Email"/>
          <input onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password"/>
          <button className="bg-blue-600 text-white font-bold cursor-pointer py-3 rounded-2xl">
            Register
          </button>
          {error && <div className="text-red-500">{error}</div>}
          
          <Link href={"/login"}>already have an account? <span className="underline text-black dark:text-white">Login</span></Link>
        </form>
      </div>
    </div>
  );

}