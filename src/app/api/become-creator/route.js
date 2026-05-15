import connectDB from "@/lib/mongodb";

import User from "@/models/User";

export async function POST(req) {

  try {

    await connectDB();

    const body = await req.json();

    const { email } = body;

    const updatedUser = await User.findOneAndUpdate(
      { email },
      { isCreator: true },
      { new: true }
    );

    return Response.json({
      success: true,
      user: updatedUser,
    });

  } catch (error) {

    console.log(error);

    return Response.json({
      success: false,
    });

  }
}