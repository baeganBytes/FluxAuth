"use client";
import axios from "axios";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import "../globals.css";
import { Bitcount_Single } from "next/font/google";
import { Ubuntu } from "next/font/google";

const bitcountSingle = Bitcount_Single({
  weight: "400",
  display: "swap",
});

const ubuntu = Ubuntu({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export default function VerifyEmailPage() {
  const [token, setToken] = useState("");
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const verifyUserEmail = async () => {
    try {
      await axios.post("/api/users/verify-email", { token: token.trim() });
      setVerified(true);
    } catch (error: any) {
      const msg =
        error?.response?.data?.error ||
        error?.response?.data ||
        error?.message ||
        "Unknown error";
      setError(String(msg));
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlToken = params.get("token")?.trim() || "";
    setToken(urlToken);
  }, []);

  useEffect(() => {
    if (token && token.length > 0) {
      verifyUserEmail();
    }
  }, [token]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 bg-primary">
      <div
        className={`${ubuntu.className} text-primary p-5 rounded-md bg-secondary`}
      >
        <h1 className={`text-5xl ${bitcountSingle.className}`}>Verify Email</h1>
        {verified && (
          <div>
            <h2 className="text-2xl">Email verified successfully</h2>
            <Link href="/login" className="text-2xl text-dark underline">
              Login
            </Link>
          </div>
        )}
        {error && (
          <div>
            <h2 className="text-2xl bg-dark p-2 rounded-md">
              An error occurred
            </h2>
            <p className="p-2 text-2xl">{error}</p>
          </div>
        )}
      </div>
    </div>
  );
}
