"use client";
import axios from "axios";
import Link from "next/link";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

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
    <div className="bg-black text-white">
      <div className="flex flex-col items-center justify-center min-h-screen py-2">
        <h1>Profile</h1>
        <hr />
        <p>Profile page</p>
        {loading ? (
          <p>Loading...</p>
        ) : data ? (
          <div className="text-center">
            <h2 className="mt-2">Username: {data.username}</h2>
            <p>Email: {data.email}</p>
            <Link
              href={`/profile/${data.id}`}
              className="text-blue-400 underline"
            >
              View profile details
            </Link>
          </div>
        ) : (
          <p>No user data found.</p>
        )}
        <hr />
        <button
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold p-2 rounded m-4 cursor-pointer"
          onClick={logout}
        >
          Logout
        </button>
        <button
          className="bg-purple-500 hover:bg-purple-700 text-white font-bold p-2 rounded m-4 cursor-pointer"
          onClick={getUserDetails}
        >
          Refresh data
        </button>
      </div>
    </div>
  );
}
