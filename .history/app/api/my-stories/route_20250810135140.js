import { db } from '@/config/db';
import { storyTable } from '@/config/schema';
import { currentUser } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import { eq } from 'drizzle-orm'; // <-- Add this import

export async function GET() {
  const user = await currentUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const email = user.primaryEmailAddress?.emailAddress;
  if (!email) {
    return NextResponse.json({ error: 'No email found' }, { status: 400 });
  }

  const stories = await db
    .select()
    .from(storyTable)
    .where(eq(storyTable.email,user?.primaryEmailAddress?.emailAddress))

   

  return NextResponse.json({ stories });
}
