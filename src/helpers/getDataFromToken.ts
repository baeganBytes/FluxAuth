import { NextRequest } from "next/server";
import jwt from "jsonwebtoken";
import environmentVariables from "@/env";

export const getDataFromToken = (request: NextRequest) => {
  try {
    const token = request.cookies.get("token")?.value || "";
    const decodedToken: any = jwt.verify(
      token,
      environmentVariables.TOKEN_SECRET!,
    );
    return decodedToken.id;
  } catch (error: any) {
    throw new Error(error.message);
  }
};
