"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Bitcount_Single } from "next/font/google";
import { Ubuntu } from "next/font/google";
import toast from "react-hot-toast";

const bitcountSingle = Bitcount_Single({
  weight: "400",
  display: "swap",
});

const ubuntu = Ubuntu({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export default function ResetPasswordPage() {
  const searchParams = useSearchParams();

  const token = searchParams.get("token");

  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    try {
      setLoading(true);

      const response = await fetch("/api/users/reset-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token,
          newPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error);
      }

      setMessage(data.message);
      toast.success("Password was set successfully.");
    } catch (error: any) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-primary">
      <div
        className={`gap-5 ${ubuntu.className} bg-secondary p-5 rounded-md text-primary`}
      >
        <h1 className={`${bitcountSingle.className} text-4xl`}>
          Reset Password
        </h1>

        <input
          className={`p-1 border-2 border-accent rounded-lg mt-4 mb-4 focus:outline-none focus:border-primary text-primary w-full`}
          type="password"
          placeholder="Enter new password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />
        <br />

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="p-2 border-2 border-secondary bg-dark cursor-pointer rounded-lg focus:outline-none focus:border-accent text-accent w-full mb-2"
        >
          {loading ? "Resetting..." : "Reset Password"}
        </button>

        <p>{message}</p>
      </div>
    </div>
  );
}
