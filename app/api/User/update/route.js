import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import connectDB from "@/app/lib/db";
import User from "@/app/model/user";

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
    }

    const { username, bio, chaiPrice } = await req.json();

    if (!username) {
      return new Response(JSON.stringify({ error: "Username required" }), { status: 400 });
    }

    await connectDB();

    const user = await User.findOneAndUpdate(
      { email: session.user.email },
      { username, bio, chaiPrice },
      { new: true }
    );

    return new Response(JSON.stringify(user), { status: 200 });
  } catch (err) {
    console.error("Update Error:", err);
    return new Response(JSON.stringify({ error: "Update failed" }), { status: 500 });
  }
}
