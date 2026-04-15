"use server";

import Razorpay from "razorpay";
import mockRazorpay from "@/app/lib/mockRazorpay";
import Payment from "@/app/model/Payment";
import mongoose from "mongoose";

const isMock = true;

const razorpay = isMock
  ? mockRazorpay
  : new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

export async function createPayment({ name, to_user, message, amount }) {
  await mongoose.connect(process.env.MONGODB_URI);

  if (!name || !amount) throw new Error("Name and amount required");

  // create order (mock or real)
  const order = await razorpay.orders.create({
    amount: amount * 100,
    currency: "INR",
  });

  // save payment to DB
  const payment = await Payment.create({
    name,
    to_user,
    message,
    amount,
    done: false,
  });

  // return success + payment ID
  return {
    success: true,
    orderId: order.id, // optional
    paymentId: payment._id.toString(), // ✅ use lowercase `payment`
  };
}




export async function markPaymentDone(paymentId) {
  await mongoose.connect(process.env.MONGODB_URI);

  await Payment.findByIdAndUpdate(paymentId, {
    done: true,
    updatedAt: new Date(),
  });

  return { success: true };
}
