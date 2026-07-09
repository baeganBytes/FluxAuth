"use client";
import Link from "next/link";
import { Bitcount_Single } from "next/font/google";
import { Ubuntu } from "next/font/google";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import "../globals.css";
import toast from "react-hot-toast";

const bitcountSingle = Bitcount_Single({
  weight: "400",
  display: "swap",
});

const ubuntu = Ubuntu({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export default function Loginpage() {
  const [user, setUser] = React.useState({
    email: "",
    password: "",
  });

  const [buttonDisabled, setButtonDisabled] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const router = useRouter();

  const onLogin = async () => {
    if (buttonDisabled) {
      toast.error("Please fill all details");
      return;
    }

    try {
      setLoading(true);
      await axios.post("/api/users/login", user);
      toast.success("Login success.");
      router.push("/profile");
    } catch (error: any) {
      console.log("Login failed!", error.response?.data ?? error.message);
      toast.error(error.response?.data?.error ?? error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user.email.length > 0 && user.password.length > 0) {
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
        <h1 className={`${bitcountSingle.className} text-5xl`}>Login</h1>
        <hr />
        <div className="flex flex-col bg-dark p-5 m-2 rounded-lg">
          <label htmlFor="email">email</label>
          <input
            className="p-1 border-2 border-accent rounded-lg mb-4 focus:outline-none focus:border-primary text-primary"
            id="email"
            type="email "
            value={user.email}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
            placeholder="email"
          />
          <label htmlFor="password">password</label>
          <input
            className="p-1 border-2 border-accent rounded-lg mb-4 focus:outline-none focus:border-primary text-primary"
            id="password"
            type="password"
            value={user.password}
            onChange={(e) => setUser({ ...user, password: e.target.value })}
            placeholder="password"
          />
          <button
            onClick={onLogin}
            className="p-2 border-2 border-secondary bg-primary cursor-pointer rounded-lg mb-4 focus:outline-none focus:border-accent"
          >
            {loading ? "Processing" : "Login"}
          </button>
        </div>
        <Link href="/forgot-password">Forgot-password?</Link>
        <Link href="/signup">Visit SignUp page</Link>
      </div>
    </div>
  );
}
