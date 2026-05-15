import connectDB from "@/lib/mongodb";

import User from "@/models/User";

export async function POST(req) {

  try {

    await connectDB();

    const body = await req.json();

    const { name, email, image } = body;

    let existingUser = await User.findOne({ email });

    if (!existingUser) {

      existingUser = await User.create({
        name,
        email,
        image,
      });

      console.log("NEW USER CREATED");

    } else {

      console.log("USER ALREADY EXISTS");

    }

    return Response.json({
      success: true,
      user: existingUser,
    });

  } catch (error) {

    console.log(error);

    return Response.json({
      success: false,
      error: error.message,
    });

  }
}