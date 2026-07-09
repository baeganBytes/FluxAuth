"use client";
import { Bitcount_Single } from "next/font/google";
import { Ubuntu } from "next/font/google";
import axios from "axios";
import Link from "next/link";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const bitcountSingle = Bitcount_Single({
  weight: "400",
  display: "swap",
});

const ubuntu = Ubuntu({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export default function ProfilePage() {
  const router = useRouter();
  const [data, setData] = useState<{
    id: string;
    username: string;
    email: string;
  } | null>(null);
  const [loading, setLoading] = useState(true);

  const logout = async () => {
    try {
      await axios.get("/api/users/logout");
      toast.success("Logout successful.");
      router.push("/login");
    } catch (error: any) {
      console.log(error.message);
      toast.error(error.message);
    }
  };

  const getUserDetails = async () => {
    try {
      setLoading(true);
      const res = await axios.get("/api/users/myself");
      setData(res.data.data);
    } catch (error: any) {
      console.log(error.message);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getUserDetails();
  }, []);

  return (
    <div className={`bg-primary text-secondary`}>
      <div
        className={`flex flex-col items-center justify-center min-h-screen py-2 px-6 ${ubuntu.className}`}
      >
        <div className="bg-secondary text-primary p-5 rounded-md">
          <h1 className={`${bitcountSingle.className} text-4xl text-left`}>
            Profile
          </h1>

          <p className="mt-2 text-center">Welcome to your profile</p>
          {loading ? (
            <p>Loading...</p>
          ) : data ? (
            <div className="text-left">
              <h2 className="mt-2">Username: {data.username}</h2>
              <p>Email: {data.email}</p>
              <Link
                href={`/profile/${data.id}`}
                className="text-dark underline"
              >
                View profile details
              </Link>
            </div>
          ) : (
            <p>No user data found.</p>
          )}

          <div className="w-60 btn flex flex-col gap-2 mt-6">
            <button
              className="py-2 w-full px-5 text-sm rounded bg-accent text-dark cursor-pointer"
              onClick={logout}
            >
              Logout
            </button>
            <button
              className="py-2 w-full px-5 text-sm rounded bg-dark text-accent cursor-pointer"
              onClick={getUserDetails}
            >
              Refresh data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
