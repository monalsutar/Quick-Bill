import User from "../../../../../models/User";
import connection from "../../../../../lib/mongo";
import nodemailer from "nodemailer";

export async function POST(req) {
  await connection();
  const { email } = await req.json();

  const user = await User.findOne({ email });
  if (!user) return Response.json({ success: false });

  const otp = Math.floor(100000 + Math.random() * 900000); // 6-digit OTP

  // Send OTP email
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: process.env.MAIL_USER,
    to: email,
    subject: "Your Password Reset OTP",
    html: `<h2>Your OTP is: ${otp}</h2>`,
  });

  return Response.json({ success: true, otp });
}
