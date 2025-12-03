import User from "../../../../models/User";
import connection from "../../../../lib/mongo";
export async function POST(req) {
  await connection();
  const { email } = await req.json();

  const user = await User.findOne({ email });

  return Response.json({ exists: !!user });
}
