import "../../../app/globals.css";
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

export default async function UserProfile({ params }: any) {
  const { id } = await params;

  return (
    <div className={`bg-primary text-primary ${ubuntu.className}`}>
      <div className="flex flex-col items-center justify-center min-h-screen py-2">
        <div className="bg-secondary p-5 rounded-md">
          <h1 className={`${bitcountSingle.className} text-5xl text-center`}>
            Profile
          </h1>
          <p className="text-3xl m-2">Profile details for :</p>
          <p className="pt-.5 pr-2 pl-2 rounded bg-dark text-secondary text-2xl">
            {id}
          </p>
        </div>
      </div>
    </div>
  );
}
