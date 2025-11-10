import { z } from "zod";
import { sql } from 'drizzle-orm';
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

// Session storage table for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table for Replit Auth
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;

// Student Profile Schema
export const studentProfileSchema = z.object({
  grade12Percentage: z.number().min(0).max(100),
  eamcetScore: z.number().min(0).optional(),
  jeeScore: z.number().min(0).optional(),
  preferredState: z.string().min(1),
  budgetMin: z.number().min(0),
  budgetMax: z.number().min(0),
  specializations: z.array(z.string()).min(1),
  extracurriculars: z.string().optional(),
});

export type StudentProfile = z.infer<typeof studentProfileSchema>;

// College Schema
export const collegeSchema = z.object({
  id: z.string(),
  name: z.string(),
  state: z.string(),
  city: z.string(),
  type: z.enum(["IIT", "NIT", "IIIT", "State", "Private", "Deemed"]),
  website: z.string().url(),
  logo: z.string().optional(),
  specializations: z.array(z.string()),
  eligibility: z.object({
    minGrade12: z.number(),
    minEamcet: z.number().optional(),
    minJee: z.number().optional(),
    acceptsEamcet: z.boolean(),
    acceptsJee: z.boolean(),
  }),
  fees: z.object({
    min: z.number(),
    max: z.number(),
    currency: z.string().default("INR"),
  }),
  admissionDeadline: z.string(),
  scholarships: z.array(z.object({
    name: z.string(),
    description: z.string(),
    amount: z.string(),
  })),
  highlights: z.array(z.string()),
  applicationRequirements: z.array(z.string()),
});

export type College = z.infer<typeof collegeSchema>;

// Recommendation Schema
export const recommendationSchema = z.object({
  college: collegeSchema,
  matchPercentage: z.number().min(0).max(100),
  matchReasons: z.array(z.string()),
  eligibilityStatus: z.object({
    meetsGradeRequirement: z.boolean(),
    meetsTestScoreRequirement: z.boolean(),
    withinBudget: z.boolean(),
    hasPreferredSpecialization: z.boolean(),
  }),
});

export type Recommendation = z.infer<typeof recommendationSchema>;

// Insert schemas
export const insertStudentProfileSchema = studentProfileSchema;
export type InsertStudentProfile = z.infer<typeof insertStudentProfileSchema>;
