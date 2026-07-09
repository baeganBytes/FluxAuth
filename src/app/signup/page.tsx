"use client";
import { Bitcount_Single } from "next/font/google";
import { Ubuntu } from "next/font/google";
import Link from "next/link";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";
import "../globals.css";

const bitcountSingle = Bitcount_Single({
  weight: "400",
  display: "swap",
});

const ubuntu = Ubuntu({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export default function Signinpage() {
  const router = useRouter();
  const [user, setUser] = React.useState({
    email: "",
    password: "",
    username: "",
  });

  const [buttonDisabled, setButtonDisabled] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const onSignup = async () => {
    if (buttonDisabled) {
      toast.error("Please fill all details");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post("/api/users/signup", user);
      console.log("Signup success", response.data);
      toast.success("Signed in successfully.");

      router.push("/login");
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.error || error?.message || "Signup failed";

      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (
      user.email.length > 0 &&
      user.password.length > 0 &&
      user.username.length > 0
    ) {
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
    }
  }, [user]);

  return (
    <div className={`bg-primary text-secondary`}>
      <div
        className={`flex flex-col items-center justify-center min-h-screen py-2 ${ubuntu.className}`}
      >
        <h1 className={`${bitcountSingle.className} text-5xl`}>
          {loading ? "Processing" : "Signup"}
        </h1>
        <hr />
        <div className="flex flex-col bg-dark p-5 m-2 rounded-lg">
          <label htmlFor="username" className="text-left">
            username
          </label>
          <input
            className="p-1 border-2 border-accent rounded-lg mb-4 focus:outline-none focus:border-primary text-primary"
            id="username"
            type="text"
            value={user.username}
            onChange={(e) => setUser({ ...user, username: e.target.value })}
            placeholder="username"
          />
          <label htmlFor="email">email</label>
          <input
            className="p-1 border-2 border-accent rounded-lg mb-4 focus:outline-none focus:border-primary text-primary"
            id="email"
            type="email"
            value={user.email}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
            placeholder="email"
          />
          <label htmlFor="password">password</label>
          <input
            className="p-1 border-2 border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-700 text-primary"
            id="password"
            type="password"
            value={user.password}
            onChange={(e) => setUser({ ...user, password: e.target.value })}
            placeholder="password"
          />
          <button
            onClick={onSignup}
            className="p-2 border-2 border-secondary bg-primary cursor-pointer rounded-lg mb-4 focus:outline-none focus:border-accent"
            type="submit"
          >
            {buttonDisabled ? "Nahh!" : "SignUp"}
          </button>
        </div>
        <Link href="/login">Visit login page</Link>
      </div>
    </div>
  );
}
