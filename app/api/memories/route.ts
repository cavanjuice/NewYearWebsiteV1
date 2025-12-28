import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "data", "memories.json");

export async function GET() {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      return NextResponse.json([]);
    }
    const fileContent = fs.readFileSync(DATA_FILE, "utf-8");
    const memories = JSON.parse(fileContent);
    return NextResponse.json(memories);
  } catch (error) {
    return NextResponse.json({ error: "Failed to load memories" }, { status: 500 });
  }
}
