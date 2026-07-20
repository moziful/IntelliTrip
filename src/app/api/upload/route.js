import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const formData = await request.formData();
    const image = formData.get("image");

    if (!image) {
      return NextResponse.json(
        { error: "No image provided" },
        { status: 400 }
      );
    }

    const apiKey = process.env.IMGBB_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "ImageBB API key not configured" },
        { status: 500 }
      );
    }

    // Forward to ImageBB
    const imgbbForm = new FormData();
    imgbbForm.append("image", image);

    const response = await fetch(
      `https://api.imgbb.com/1/upload?key=${apiKey}`,
      {
        method: "POST",
        body: imgbbForm,
      }
    );

    const data = await response.json();

    if (!data.success) {
      return NextResponse.json(
        { error: data.error?.message || "Upload failed" },
        { status: 400 }
      );
    }

    return NextResponse.json({
      url: data.data.display_url,
      thumb: data.data.thumb?.url,
      deleteUrl: data.data.delete_url,
    });
  } catch (error) {
    console.error("ImageBB upload error:", error);
    return NextResponse.json(
      { error: "Internal server error during upload" },
      { status: 500 }
    );
  }
}
