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
  title: text("title").notNull(), // Maps to storySubject from frontend
  type: varchar("type", { length: 50 }).notNull(), // "Story Book", "Bed Story", "Educational"
  ageGroup: varchar("age_group", { length: 20 }).notNull(), // "0-2 Years", "3-5 Years", "6-8 Years"
  
  // Generated story content (from AI)
  content: json("content").notNull(), // Full story JSON from Gemini API
  
  // Story metadata
  description: text("description"), // Story summary/description
  totalPages: integer("total_pages"), // Number of pages in the story
  
  // Image and media
  coverImage: text("cover_image"), // URL for story cover image
  imagePrompt: text("image_prompt"), // Prompt used to generate cover image
  
  // User information
  userEmail: varchar("user_email", { length: 255 }).notNull(),
  userId: varchar("user_id", { length: 255 }), // Clerk user ID
  
  // Story status
  isPublished: boolean("is_published").default(false), // Whether story is published/shared
  isCompleted: boolean("is_completed").default(true), // Whether story generation is complete
  
  // Timestamps
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});