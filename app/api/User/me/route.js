import { getToken } from "next-auth/jwt";
import connectDB from "@/app/lib/db";
import User from "@/app/model/user";

export async function GET(req) {
  const token = await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET,
  });

  if (!token) {
    return Response.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  await connectDB();

  const user = await User.findById(
    token.sub,
    "name email username bio chaiPrice"
  );

  return Response.json(user, { status: 200 });
}
