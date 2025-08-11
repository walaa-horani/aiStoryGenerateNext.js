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
   const { storyType, ageGroup } = await req.json() // 
   
   const user = await currentUser()
   
   if (!user) {
     return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
   }


const PROMPT = `Suggest 3 creative and original children's story ideas for the following type:
- Story Type: ${storyType}
- Age Group: ${ageGroup}

Return ONLY valid JSON in this format:
{
  "suggestions": [
    {
      "title": "Suggested story title",
      "description": "Short summary of the story idea"
    }
  ]
}

`

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });
  
  const config = {
     responseMimeType: 'application/json',
  };
  const model = 'gemini-2.5-flash-preview-05-20';
  const contents = [
    {
      role: 'user',
      parts: [
        {
          text: PROMPT,
        },
      ],
    },
  ];

  const response = await ai.models.generateContent({
    model,
    config,
    contents,
  });
  
console.log(response.candidates[0].content.parts[0].text)
const rowRES =response?.candidates[0]?.content?.parts[0]?.text
const rowJSON = rowRES.replace('```json','').replace('```','')

 const ResJson = JSON.parse(rowJSON)

 const imagePrompt = ResJson.story?.imagePrompt;
const imageURL = await generateImage(imagePrompt);



   const result = await db.insert(storyTable).values({
    storyId: uuid4(),
    storySubject:storySubject,
    storyType:storyType,
    ageGroup:ageGroup,
    content:ResJson,
    imageURL: imageURL,
    email: user?.primaryEmailAddress?.emailAddress,
   })

   return NextResponse.json({success: true, storyId: storyId})
   
}


const generateImage= async(imagePrompt)=>{


  const BASE_URL='https://aigurulab.tech';
const result = await axios.post(BASE_URL+'/api/generate-image',
        {
            width: 1024,
            height: 1024,
            input: imagePrompt,
            model: 'sdxl',//'flux'
            aspectRatio:"16:9"//Applicable to Flux model only
        },
        {
            headers: {
                'x-api-key': process.env.GURU_LAB_API_KEY, // Your API Key
                'Content-Type': 'application/json', // Content Type
            },
        })
console.log(result.data.image) //Output Result: Base 64 Image
return result.data.image;
}