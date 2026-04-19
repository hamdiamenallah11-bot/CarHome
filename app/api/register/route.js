import { NextResponse } from "next/server";
import { connectToDatabase } from "@/utils/mongodb";
import bcrypt from "bcryptjs";
import User from "@/models/User";

export async function POST(req) {
  try {
    const { fullName, email, password } = await req.json();

    const hashedPassword = await bcrypt.hash(password, 10);

    await connectToDatabase();

    await User.create({ fullName, email, password: hashedPassword });

    console.log("fullName :", fullName );
    console.log("email :", email );
    console.log("password :", password );
    
    return NextResponse.json({ message: "User registered successfully" }, { status: 201
    })
  } catch (error) {
    return NextResponse.json({ error: "Failed to register user" }, { status: 500 });
  }
}