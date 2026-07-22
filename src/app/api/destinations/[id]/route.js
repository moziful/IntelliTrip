import { NextResponse } from "next/server";
import clientPromise from "@/lib/db";
import { ObjectId } from "mongodb";

async function getDb() {
  const client = await clientPromise;
  return client.db("IntelliTrip");
}

export async function GET(request, { params }) {
  try {
    const db = await getDb();
    const { id } = await params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid destination ID format" }, { status: 400 });
    }

    const destination = await db.collection("destinations").findOne({ _id: new ObjectId(id) });
    if (!destination) {
      return NextResponse.json({ error: "Destination not found" }, { status: 404 });
    }

    // Fetch related items
    const reviews = await db.collection("reviews").find({ destinationId: id }).toArray();
    const related = await db.collection("destinations").find({ 
      category: destination.category, 
      _id: { $ne: new ObjectId(id) } 
    }).limit(3).toArray();

    return NextResponse.json({
      destination,
      reviews,
      related
    });
  } catch (error) {
    console.error("Fetch single destination error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
