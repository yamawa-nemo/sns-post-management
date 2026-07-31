import {
  index,
  pgEnum,
  pgTable,
  primaryKey,
  text,
  timestamp,
  unique,
  uuid,
} from "drizzle-orm/pg-core";

export const platformEnum = pgEnum("platform", ["x", "note"]);

export const postStatusEnum = pgEnum("post_status", [
  "draft",
  "ready",
  "published",
]);

export const contentPlans = pgTable("content_plans", {
  id: uuid("id").defaultRandom().primaryKey(),

  theme: text("theme").notNull(),

  memo: text("memo"),

  createdAt: timestamp("created_at", {
    withTimezone: true,
    mode: "date",
  })
    .defaultNow()
    .notNull(),

  updatedAt: timestamp("updated_at", {
    withTimezone: true,
    mode: "date",
  })
    .defaultNow()
    .notNull(),
});

export const postVariants = pgTable(
  "post_variants",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    contentPlanId: uuid("content_plan_id")
      .notNull()
      .references(() => contentPlans.id, {
        onDelete: "cascade",
      }),

    platform: platformEnum("platform").notNull(),

    status: postStatusEnum("status").default("draft").notNull(),

    title: text("title"),

    content: text("content").default("").notNull(),

    scheduledAt: timestamp("scheduled_at", {
      withTimezone: true,
      mode: "date",
    }),

    publishedAt: timestamp("published_at", {
      withTimezone: true,
      mode: "date",
    }),

    publishedUrl: text("published_url"),

    createdAt: timestamp("created_at", {
      withTimezone: true,
      mode: "date",
    })
      .defaultNow()
      .notNull(),

    updatedAt: timestamp("updated_at", {
      withTimezone: true,
      mode: "date",
    })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    unique("post_variants_plan_platform_unique").on(
      table.contentPlanId,
      table.platform,
    ),
    index("post_variants_scheduled_at_index").on(table.scheduledAt),
  ],
);

export const tags = pgTable("tags", {
  id: uuid("id").defaultRandom().primaryKey(),

  name: text("name").notNull().unique(),

  createdAt: timestamp("created_at", {
    withTimezone: true,
    mode: "date",
  })
    .defaultNow()
    .notNull(),
});

export const contentPlanTags = pgTable(
  "content_plan_tags",
  {
    contentPlanId: uuid("content_plan_id")
      .notNull()
      .references(() => contentPlans.id, {
        onDelete: "cascade",
      }),

    tagId: uuid("tag_id")
      .notNull()
      .references(() => tags.id, {
        onDelete: "cascade",
      }),
  },
  (table) => [
    primaryKey({
      columns: [table.contentPlanId, table.tagId],
    }),
  ],
);