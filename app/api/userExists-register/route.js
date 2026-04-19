import { NextResponse } from 'next/server';
import { connectToDatabase } from '../../../utils/mongodb';
import User from '@/models/User';

export async function POST(request) {
  try {
    const { email } = await request.json();
    await connectToDatabase();
    const user = await User.findOne({ email }).select("_id");
    console.log("user :", user);
  
    return NextResponse.json({user});
    
  } catch (error) {
    return NextResponse.json({ error: "Failed to check user existence" }, { status: 500 });
  }
}