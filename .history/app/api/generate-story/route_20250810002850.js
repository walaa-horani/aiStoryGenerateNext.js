import { db } from '@/config/db';
import { storiesTable, storyTable } from '@/config/schema'; // Changed from coursesTable to storiesTable
import { currentUser } from '@clerk/nextjs/server';
import {
  GoogleGenAI,
} from '@google/genai';
import axios from 'axios';
import { NextResponse } from 'next/server';
import uuid4 from "uuid4";

export async function POST(req) {
   const { storySubject, storyType, ageGroup } = await req.json() // 
   
   const user = await currentUser()
   
   if (!user) {
     return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
   }


   const result = await db.insert(storyTable).values
   
}