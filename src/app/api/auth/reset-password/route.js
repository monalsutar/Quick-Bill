import User from "../../../../../models/User";
import connection from "../../../../../lib/mongo";
import bcrypt from "bcryptjs";

export async function POST(req) {
  await connection();
  const { email, newPass } = await req.json();

  const hashed = await bcrypt.hash(newPass, 10);

  await User.findOneAndUpdate(
    { email },
    { pass: hashed }
  );

  return Response.json({ message: "Password updated" }, { status: 200 });
}
