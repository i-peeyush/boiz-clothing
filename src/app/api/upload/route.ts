import { NextRequest, NextResponse } from "next/server";
import { getUploadSignature } from "@/lib/cloudinary";
import { auth } from "@clerk/nextjs/server";
import { isAdmin } from "@/lib/auth";

export async function GET() {
  const admin = await isAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const signature = getUploadSignature();
    return NextResponse.json(signature);
  } catch {
    return NextResponse.json(
      { error: "Cloudinary not configured" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const admin = await isAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { url, folder } = await req.json();

  if (!url) {
    return NextResponse.json({ error: "URL required" }, { status: 400 });
  }

  const { uploadImage } = await import("@/lib/cloudinary");
  const result = await uploadImage(url, folder);

  return NextResponse.json(result);
}
