import { notFound } from "next/navigation";
import connectDB from "@/app/lib/db";
import User from "@/app/model/user";
import UsernameClient from "./UsernameClient";

export default async function Page({ params }) {
  const { username } = params;

  await connectDB();

  const user = await User.findOne({ name });

  if (!user) {
    notFound(); // ✅ true Next.js 404
  }

  return <UsernameClient username={username} />;
}
