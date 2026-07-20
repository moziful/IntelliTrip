import { NextResponse } from "next/server";
import clientPromise from "@/lib/db";
import { ObjectId } from "mongodb";

async function getDb() {
  const client = await clientPromise;
  return client.db("IntelliTrip");
}

export async function GET(request) {
  try {
    const db = await getDb();
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");
    const role = searchParams.get("role");

    // Fetch collections
    const destinations = await db.collection("destinations").find({}).toArray();
    const reviews = await db.collection("reviews").find({}).toArray();
    const users = await db.collection("user").find({}).toArray();

    let trips = [];
    let favorites = [];

    if (userId) {
      trips = await db.collection("trips").find({ userId }).toArray();
      favorites = await db.collection("favorites").find({ userId }).toArray();
    } else {
      trips = await db.collection("trips").find({}).toArray();
      favorites = await db.collection("favorites").find({}).toArray();
    }

    return NextResponse.json({
      destinations,
      reviews,
      users,
      trips,
      favorites
    });
  } catch (error) {
    console.error("Dashboard data fetch error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// Support CRUD operations inside dashboard
export async function POST(request) {
  try {
    const db = await getDb();
    const body = await request.json();
    const { action, collection, data, id } = body;

    if (!collection) {
      return NextResponse.json({ error: "Collection name required" }, { status: 400 });
    }

    const col = db.collection(collection);

    if (action === "insert") {
      const res = await col.insertOne({ ...data, createdAt: new Date() });
      return NextResponse.json({ success: true, id: res.insertedId });
    }

    if (action === "update") {
      const res = await col.updateOne(
        { _id: new ObjectId(id) },
        { $set: { ...data, updatedAt: new Date() } }
      );
      return NextResponse.json({ success: true, modifiedCount: res.modifiedCount });
    }

    if (action === "delete") {
      const res = await col.deleteOne({ _id: new ObjectId(id) });
      return NextResponse.json({ success: true, deletedCount: res.deletedCount });
    }

    // Custom role update — match on _id (ObjectId) as stored by Better-Auth's MongoDB adapter
    if (action === "update-user-role") {
      const res = await col.updateOne(
        { _id: new ObjectId(id) },
        { $set: { role: data.role, updatedAt: new Date() } }
      );
      return NextResponse.json({ success: true, modifiedCount: res.modifiedCount });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("Dashboard database mutation error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
