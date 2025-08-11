import { json, text } from "drizzle-orm/gel-core";
import { integer, pgTable, varchar } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  
  email: varchar({ length: 255 }).notNull().unique(),
});


export const storiesTable = pgTable("stories", {
  // Primary key
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  
  // Story basic information (from frontend)
  storySubject: varchar(), // Maps to storySubject from frontend
  storyType: varchar(), // "Story Book", "Bed Story", "Educational"
  ageGroup: varchar(), // "0-2 Years", "3-5 Years", "6-8 Years"
  
  // Generated story content (from AI)
  content: json("content"), // Full story JSON from Gemini API
  
 
  
  email:varchar('email').references(() =>usersTable.email)
  
  
});