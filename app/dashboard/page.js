'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion } from "framer-motion";
import { toast } from 'react-toastify';

const Page = () => {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    username: "",
    bio: "",
    chaiPrice: ""
  });

  // Redirect if not logged in
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push('/login');
    }
  }, [status, router]);

  // Fetch user data from DB
  useEffect(() => {
    if (status === "authenticated") {
      fetchUser();
    }
  }, [status]);

  const fetchUser = async () => {
    try {
      const res = await fetch("/api/User/me", {
        method: "GET",
        credentials: "include",
        cache: "no-store"
      });
      const data = await res.json();
      setForm({
        name: data.name || "",
        email: data.email || "",
        username: data.username || "",
        bio: data.bio || "",
        chaiPrice: data.chaiPrice || ""
      });
    } catch (err) {
      console.error(err);
    }
  };

  const saveProfile = async () => {
    if (!form.username) {
      alert("Username is required");
      return;
    }
    if (form.username.includes(" ")) {
      alert("Username cannot contain spaces");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch("/api/User/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: form.username,
          bio: form.bio,
          chaiPrice: form.chaiPrice
        })
      });

      if (!res.ok) throw new Error("Update failed");
      toast.success("Profile updated successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (status === "loading") {
    return <p className="text-white text-center mt-10">Loading...</p>;
  }

  // Framer Motion Variants
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 120, damping: 15 }
    },
  };

  return (
    <motion.div
      className="parent min-h-[80vh] text-white px-4 sm:px-6 lg:px-0"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Heading */}
      <motion.h1
        className="text-2xl sm:text-3xl lg:text-4xl text-center my-6 font-bold"
        variants={itemVariants}
      >
        Welcome to your Dashboard
      </motion.h1>

      {/* Inputs */}
      <motion.div
        className="
      inputs 
      flex flex-col gap-4 
      w-full 
      sm:w-4/5 
      md:w-2/3 
      lg:w-1/2 
      xl:w-2/5
      mx-auto 
      p-4 sm:p-6 
      rounded-lg 
      bg-black/20 
      backdrop-blur
    "
        variants={containerVariants}
      >
        <motion.label className="flex flex-col text-sm sm:text-base" variants={itemVariants}>
          Name
          <input
            className="bg-gray-800 p-2 sm:p-2.5 rounded mt-1"
            value={form.name}
            disabled
          />
        </motion.label>

        <motion.label className="flex flex-col text-sm sm:text-base" variants={itemVariants}>
          Email
          <input
            className="bg-gray-800 p-2 sm:p-2.5 rounded mt-1"
            value={form.email}
            disabled
          />
        </motion.label>

        <motion.label className="flex flex-col text-sm sm:text-base" variants={itemVariants}>
          Username
          <input
            className="bg-gray-800 p-2 sm:p-2.5 rounded mt-1"
            placeholder="No blank spaces allowed"
            value={form.username}
            onChange={(e) =>
              setForm({ ...form, username: e.target.value })
            }
          />
        </motion.label>

        <motion.label className="flex flex-col text-sm sm:text-base" variants={itemVariants}>
          Bio
          <textarea
            rows={3}
            className="bg-gray-800 p-2 sm:p-2.5 rounded mt-1 resize-none"
            value={form.bio}
            onChange={(e) =>
              setForm({ ...form, bio: e.target.value })
            }
          />
        </motion.label>

        <motion.label className="flex flex-col text-sm sm:text-base" variants={itemVariants}>
          Chai Price
          <input
            type="number"
            className="bg-gray-800 p-2 sm:p-2.5 rounded mt-1"
            value={form.chaiPrice}
            onChange={(e) =>
              setForm({ ...form, chaiPrice: e.target.value })
            }
          />
        </motion.label>

        <motion.button
          onClick={saveProfile}
          disabled={loading}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className={`
        w-full mt-3 p-2.5 rounded font-semibold transition cursor-pointer
        ${loading
              ? "bg-gray-500 cursor-not-allowed"
              : "bg-blue-500 hover:bg-blue-600"}
      `}
          variants={itemVariants}
        >
          {loading ? "Saving..." : "Save Changes"}
        </motion.button>
      </motion.div>
    </motion.div>

  );
};

export default Page;
