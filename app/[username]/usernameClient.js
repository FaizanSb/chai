'use client';

import { useState, useEffect } from "react";
import { createPayment, markPaymentDone } from "../action/useraction";
import { toast } from "react-toastify";
import { motion } from "framer-motion";


export default function UsernameClient({ username, bio }) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [list, setList] = useState([]);

  const boxVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };


  async function loadPayments() {
    try {
      const res = await fetch('api/payment');

      const data = await res.json();
      setList(data);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    loadPayments();
  }, []);

  const handlePay = async () => {
    if (!name || !amount) {
      toast.error("Name and amount are required");
      return;
    }

    try {
      setLoading(true);

      const res = await createPayment({
        name,
        to_user: username,
        message,
        amount: Number(amount),
      });

      await markPaymentDone(res.paymentId);

      toast.success("Thanks for your donation ☕");

      setName("");
      setMessage("");
      setAmount("");
      loadPayments();

    } catch (err) {
      console.error(err);
      toast.error("Payment failed. Try again!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="cover text-white text-2xl w-screen relative min-h-[80vh]">

      <img src="/images/patreonBen.gif" alt="coverImg" className="w-full" />

      <div className="profile bg-blue-700 relative">
        <img
          src="/images/profile.gif"
          alt="profile"
          width={85}
          height={85}
          className="absolute -top-8 left-1/2 -translate-x-1/2 rounded-full"
        />
      </div>

      <div className="w-1/2 m-auto mt-14 text-center">
        <div className="font-bold">@{username}</div>
        <p className="text-sm text-gray-400">
          {bio || "Get Donations from your Supportor"}
        </p>

        <p className="text-sm text-gray-400">
          {list.length} members · $
          {list.reduce((sum, item) => sum + item.amount, 0) } relaeses
        </p>
      </div>

      <div className="payment flex gap-3 w-full justify-center my-10 flex-col md:flex-row items-center ">

        {/* SUPPORTERS */}
        <motion.div
          className="supportors bg-gray-800 w-[48%] p-4 text-sm rounded max-md:w-full max-w-[95vw] max-sm:mx-0 mx-auto h-[315px] overflow-y-auto
              scrollbar-thin scrollbar-thumb-gray-800 scrollbar-track-gray-700 hover:scrollbar-thumb-gray-900 max-md:mx-0"

          variants={boxVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h3 className="font-bold text-xl mb-4 text-center">Supporters</h3>

          {list.length === 0 && (
            <p className="text-center text-gray-400">No supporters yet ☕</p>
          )}

          {list.map((item) => (
            <div
              key={item._id}
              className="p-2 bg-gray-700 rounded flex gap-2 items-center mb-2"
            >
              <img src="/images/avatar.gif" alt="Avatar" width={40} />
              <p>
                <b>{item.name}</b> donated <b>${item.amount}</b>
                {item.message && ` — "${item.message}"`}
              </p>
            </div>
          ))}
        </motion.div>

        {/* PAYMENT */}
        <motion.div
          className="bg-gray-800 w-[40%] p-4 text-sm rounded max-md:w-full
  max-w-[95vw]
  mx-auto"
          variants={boxVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h3 className="font-bold text-xl mb-4 text-center">Make a Payment</h3>

          <div className="flex flex-col gap-2">
            <input
              type="text"
              placeholder="Enter Name"
              className="bg-gray-600 h-10 rounded px-3"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="text"
              placeholder="Enter Message"
              className="bg-gray-600 h-10 rounded px-3"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />

            <input
              type="number"
              placeholder="Enter Amount in $"
              className="bg-gray-600 h-10 rounded px-3"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handlePay}
              disabled={loading}
              className="bg-cyan-400 text-black font-bold py-2 rounded hover:bg-cyan-600 cursor-pointer"
            >
              {loading ? "Processing..." : "Pay"}
            </motion.button>

            <div className="flex gap-2 mt-2">
              {[10, 20, 30].map((val) => (
                <button
                  key={val}
                  className="bg-gray-600 p-2 rounded hover:bg-gray-700 cursor-pointer"
                  onClick={() => setAmount(val)}
                >
                  Pay ${val}
                </button>
              ))}
            </div>
          </div>
        </motion.div>


      </div>
    </div>
  );
}
