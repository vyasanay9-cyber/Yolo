import { pgTable, serial, text, integer, boolean, timestamp } from "drizzle-orm/pg-core";

export const subjects = pgTable("subjects", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  shortName: text("short_name").notNull(),
  exam: text("exam").notNull(), // CDS / AFCAT / MATHS
  color: text("color").notNull().default("#1a3a2a"),
  icon: text("icon").notNull().default("book"),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const topics = pgTable("topics", {
  id: serial("id").primaryKey(),
  subjectId: integer("subject_id").notNull().references(() => subjects.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  status: text("status").notNull().default("pending"), // done | pending
  importance: text("importance").notNull().default("good"), // must | good | low
  expectedQs: text("expected_qs").notNull().default("—"),
  pyqNote: text("pyq_note").notNull().default(""),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const subTopics = pgTable("sub_topics", {
  id: serial("id").primaryKey(),
  topicId: integer("topic_id").notNull().references(() => topics.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  status: text("status").notNull().default("pending"), // done | pending
  importance: text("importance").notNull().default("good"), // must | good | low
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export type Subject = typeof subjects.$inferSelect;
export type Topic = typeof topics.$inferSelect;
export type SubTopic = typeof subTopics.$inferSelect;
