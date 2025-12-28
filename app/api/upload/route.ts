import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { writeFile } from "fs/promises";

const DATA_FILE = path.join(process.cwd(), "data", "memories.json");
const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const type = formData.get("type") as string;
    const author = formData.get("author") as string;
    const caption = formData.get("caption") as string;
    const contentText = formData.get("content") as string;
    const file = formData.get("file") as File | null;

    let content = "";

    if (type === "photo" && file) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      
      const filename = `${Date.now()}-${file.name.replace(/\s/g, "-")}`;
      const filepath = path.join(UPLOAD_DIR, filename);
      
      await writeFile(filepath, buffer);
      content = `/uploads/${filename}`;
    } else {
      content = contentText || "";
    }

    // Read existing
    let memories = [];
    if (fs.existsSync(DATA_FILE)) {
      const filedata = fs.readFileSync(DATA_FILE, "utf-8");
      memories = JSON.parse(filedata);
    }

    const newMemory = {
      id: Date.now().toString(),
      type,
      content,
      caption: caption || "",
      author: author || "Anonymous",
      rotation: Math.floor(Math.random() * 10) - 5, // Random rotation -5 to 5
      timestamp: new Date().toISOString(),
    };

    memories.unshift(newMemory);

    fs.writeFileSync(DATA_FILE, JSON.stringify(memories, null, 2));

    return NextResponse.json(newMemory);

  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Failed to upload" }, { status: 500 });
  }
}
