import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

// SAVE DATA
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const client = await clientPromise;
    const db = client.db(); // uses myDatabase from URI

    const result = await db.collection("users").insertOne(body);

    return NextResponse.json({ success: true, insertedId: result.insertedId });
  } catch (error) {
    return NextResponse.json({ success: false, error });
  }
}

// FETCH DATA
export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db();

    const users = await db.collection("users").find({}).toArray();

    return NextResponse.json(users);
  } catch (error) {
    return NextResponse.json({ success: false, error });
  }
}