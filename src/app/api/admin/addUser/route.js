import User from "../../../../../models/User";
import dbConnect from "../../../../../lib/dbConnect";
import bcrypt from "bcryptjs";

export async function POST(req) {
  await dbConnect();

  const body = await req.json();

  const hashedPass = body.pass
    ? await bcrypt.hash(body.pass, 10)
    : "";

  const newUser = await User.create({
    name: body.name,
    phone: body.phone,
    email: body.email,
    pass: hashedPass,
    role: body.role,
    googleId: body.googleId || "",
    image: body.image || "",
  });

  return Response.json({ success: true, user: newUser });
}
