import { cookies } from "next/headers";
import { Bitcount_Single, Ubuntu } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import "./layout";

const bitcountSingle = Bitcount_Single({
  weight: "400",
  display: "swap",
});

const ubuntu = Ubuntu({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export default async function Home() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token");

  return (
    <div className="min-h-screen flex flex-col bg-primary">
      <div className="flex-1 flex flex-col items-center justify-center">
        <h1 className={`${bitcountSingle.className} text-5xl text-secondary`}>
          Log In. Level Up.
        </h1>

        <h1
          className={`${ubuntu.className} text-lg text-secondary w-100 text-center`}
        >
          Sign up, log in, and make things happen. Your next big move is one
          click away.
        </h1>

        <div className="btn flex flex-row gap-2 mt-6">
          <Link
            href="/login"
            className={`py-2 px-5 text-xl rounded bg-accent text-dark cursor-pointer ${ubuntu.className} ${
              token ? "line-through pointer-events-none opacity-50" : ""
            }`}
          >
            Login
          </Link>

          <Link
            href="/signup"
            className={`py-2 px-5 text-xl rounded bg-dark text-accent cursor-pointer ${ubuntu.className} ${
              token ? "line-through pointer-events-none opacity-50" : ""
            }`}
          >
            Sign Up
          </Link>
        </div>
        <Link
          href={"/profile"}
          className={`m-2 text-secondary ${ubuntu.className} ${token ? "" : "hidden"}`}
        >
          Visit profile
        </Link>
      </div>

      <p className={`text-sm text-secondary text-left m-4 ${ubuntu.className}`}>
        Icons made by{" "}
        <a
          href="https://www.flaticon.com/authors/pixelmeetup"
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          pixelmeetup
        </a>{" "}
        from{" "}
        <a
          href="https://www.flaticon.com/"
          className="underline"
          target="_blank"
        >
          Flaticon
        </a>
      </p>
    </div>
  );
}
