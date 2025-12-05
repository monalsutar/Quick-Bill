// /api/admin/deleteUser/[id]/route.js
import User from "../../../../../../models/User";

export async function DELETE(req, { params }) {
  await User.findByIdAndDelete(params.id);
  return Response.json({ success: true });
}
