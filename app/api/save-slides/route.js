import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

export async function POST(req) {
  const { images } = await req.json();

  const slidesDir = path.join(process.cwd(), "public", "slides");
  await mkdir(slidesDir, { recursive: true });

  for (const { name, data } of images) {
    const base64 = data.replace(/^data:image\/png;base64,/, "");
    const buffer = Buffer.from(base64, "base64");
    await writeFile(path.join(slidesDir, name), buffer);
  }

  return NextResponse.json({ ok: true, count: images.length });
}
