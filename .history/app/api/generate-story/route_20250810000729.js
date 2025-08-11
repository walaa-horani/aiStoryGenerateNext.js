import { db } from '@/config/db';
import { storiesTable } from '@/config/schema'; // Changed from coursesTable to storiesTable
import { currentUser } from '@clerk/nextjs/server';
import {
  GoogleGenAI,
} from '@google/genai';
import axios from 'axios';
import { NextResponse } from 'next/server';
import uuid4 from "uuid4";

export async function POST(req) {
   const { storySubject, storyType, ageGroup } = await req.json() // Match frontend field names
   
   const user = await currentUser()
   
   if (!user) {
     return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
   }
   
   // Generate a unique story ID
   const storyId = uuid4()
   
   // Create dynamic prompt for kids story generation
   const PROMPT = `
Create a magical and engaging children's story based on the following input: 
- Title/Subject: ${storySubject}
- Story Type: ${storyType}
- Age Group: ${ageGroup}

Your response should be returned strictly in JSON format and follow the schema described.

Story Details:
- Title: ${storySubject}
- Story Type: ${storyType}
- Age Group: ${ageGroup}

Create a complete children's story that includes:
- An engaging title
- A captivating story description/summary
- The story type and target age group
- Multiple chapters/pages with story content
- An image prompt for the story cover illustration

Story Requirements:
- Make the language appropriate for ${ageGroup} children
- Include moral lessons and positive values
- Create engaging characters and plot
- Make it ${storyType === 'Educational' ? 'educational and informative' : storyType === 'Bed Story' ? 'calming and soothing for bedtime' : 'adventurous and exciting'}
- Generate 5-8 chapters/pages depending on the age group

Create an appropriate image prompt for the story cover:
"Create a whimsical and colorful children's book illustration for a story about '${storySubject}'. The artwork should be in a friendly, cartoon-like style suitable for ${ageGroup} children. Include bright, cheerful colors with characters that look approachable and magical. The scene should capture the essence of '${storySubject}' with elements that would appeal to young readers. Make it look like a professional children's book cover with a dreamy, imaginative quality perfect for a ${storyType.toLowerCase()}."

Important: 
- The story content should be specifically about: ${storySubject}
- Make it appropriate for ${ageGroup} age group
- Style it as a ${storyType}
- Include positive messages and age-appropriate vocabulary
- Each chapter should be engaging but not too long for the target age group

Respond using this JSON structure only:
{
  "story": {
    "title": "string",
    "description": "string", 
    "type": "string",
    "ageGroup": "string",
    "totalPages": "number",
    "imagePrompt": "string",
    "pages": [
      {
        "pageNumber": "number",
        "title": "string",
        "content": "string",
        "imagePrompt": "string"
      }
    ]
  }
}
`;

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });
  
  const config = {
    responseMimeType: 'text/plain',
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
  const rowRES = response?.candidates[0]?.content?.parts[0]?.text
  const rowJSON = rowRES.replace('```json','').replace('```','')
  const ResJson = JSON.parse(rowJSON)
  
  const imageBanner = ResJson.story?.imagePrompt // Changed from course to story
  const imageURL = await generateImage(imageBanner)
 
  const result = await db.insert(storiesTable).values({
    title: storySubject,
    type: storyType,
    ageGroup: ageGroup,
    content: ResJson, // Store as JSON object, not stringified
    description: ResJson.story?.description,
    totalPages: ResJson.story?.totalPages,
    imagePrompt: ResJson.story?.imagePrompt,
    userEmail: user?.primaryEmailAddress?.emailAddress,
    userId: user?.id,
    isCompleted: true,
  })
    
  return NextResponse.json({success: true, storyId: storyId}) // Changed response
}

 
// const generateImage= async(imagePrompt)=>{
//     const BASE_URL='https://aigurulab.tech';
// const result = await axios.post(BASE_URL+'/api/generate-image',
//         {
//             width: 1024,
//             height: 1024,
//             input: imagePrompt,
//             model: 'sdxl',//'flux'
//             aspectRatio:"16:9"//Applicable to Flux model only
//         },
//         {
//             headers: {
//                 'x-api-key': process.env.API_KEY, // Your API Key
//                 'Content-Type': 'application/json', // Content Type
//             },
//         })
// console.log(result.data.image) //Output Result: Base 64 Image
// return result.data.image
// }