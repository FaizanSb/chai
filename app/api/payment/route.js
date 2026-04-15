import connectDB from "@/app/lib/db"; // relative path if lib is inside app
import Payment from "@/app/model/Payment";

export async function GET() {
  await connectDB();
  const payments = await Payment.find({}).sort({ createdAt: -1 });
  
  return Response.json(payments);
  
}
