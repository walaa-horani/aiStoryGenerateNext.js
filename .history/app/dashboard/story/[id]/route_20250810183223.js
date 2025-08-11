import { NextResponse } from "next/server";
import { db } from "@/config/db"; // ملف الاتصال بقاعدة البيانات
import { stories } from "@/config/schema"; // جدول القصص
import { eq } from "drizzle-orm";

export async function GET(req, { params }) {
  try {
    const { id } = params;
    const storyData = await db.select().from(stories).where(eq(stories.id, id)).limit(1);

    if (!storyData || storyData.length === 0) {
      return NextResponse.json({ error: "Story not found" }, { status: 404 });
    }

    return NextResponse.json(storyData[0]);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
