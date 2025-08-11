import { db } from '@/config/db';
import { storiesTable, storyTable } from '@/config/schema'; // Changed from coursesTable to storiesTable
import { currentUser } from '@clerk/nextjs/server';
import axios from 'axios';
import { NextResponse } from 'next/server';
import uuid4 from "uuid4";

import {
  GoogleGenAI,
} from '@google/genai';

export async function POST(req) {
   const { storySubject, storyType, ageGroup } = await req.json() // 
   
   const user = await currentUser()
   
   if (!user) {
     return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
   }




  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });
  const tools = [
    {
      googleSearch: {
      }
    },
  ];
  const config = {
    thinkingConfig: {
      thinkingBudget: -1,
    },
    tools,
  };
  const model = 'gemini-2.5-flash-preview-05-20';
  const contents = [
    {
      role: 'user',
      parts: [
        {
          text: `INSERT_INPUT_HERE`,
        },
      ],
    },
  ];

  const response = await ai.models.generateContent({
    model,
    config,
    contents,
  });
  





   const result = await db.insert(storyTable).values({
    storyId: uuid4(),
    storySubject,
    storyType,
    ageGroup,
    email: user?.primaryEmailAddress?.emailAddress,
   })

   return NextResponse.json({success: true, storyId: storyId})
   
}