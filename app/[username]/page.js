import { notFound } from "next/navigation";
import connectDB from "@/app/lib/db";
import User from "@/app/model/user";
import UsernameClient from "./usernameClient";

export default async function Page({ params }) {
  const { username } = await params;

  await connectDB();

  const formattedUsername = username.replace(/-/g, " ").trim();

  const user = await User.findOne({
    username: { $regex: `^${formattedUsername}$`, $options: "i" },
  }).lean(); // 👈 VERY IMPORTANT

  if (!user) {
    notFound();
  }

  return (
    <UsernameClient
      username={username}
      bio={user.bio}     // ✅ pass bio
     
    />
  );
}
