import { sqliteTable, integer, text, real, uniqueIndex, index } from 'drizzle-orm/sqlite-core';

export const collections = sqliteTable('collections', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull().unique(),
  description: text('description'),
  thumbnailUrl: text('thumbnail_url').notNull(),
  views: integer('views').default(0).notNull(),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
});


// Auth tables for better-auth
export const user = sqliteTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: integer("email_verified", { mode: "boolean" })
    .$defaultFn(() => false)
    .notNull(),
  image: text("image"),
  isAdmin: integer("is_admin", { mode: "boolean" }).default(false).notNull(),
  createdAt: integer("created_at", { mode: "timestamp" })
    .$defaultFn(() => new Date())
    .notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .$defaultFn(() => new Date())
    .notNull(),
});

export const session = sqliteTable("session", {
  id: text("id").primaryKey(),
  expiresAt: integer("expires_at", { mode: "timestamp" }).notNull(),
  token: text("token").notNull().unique(),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
});

export const account = sqliteTable("account", {
  id: text("id").primaryKey(),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  accessTokenExpiresAt: integer("access_token_expires_at", {
    mode: "timestamp",
  }),
  refreshTokenExpiresAt: integer("refresh_token_expires_at", {
    mode: "timestamp",
  }),
  scope: text("scope"),
  password: text("password"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull(),
});

export const verification = sqliteTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: integer("expires_at", { mode: "timestamp" }).notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(
    () => new Date(),
  ),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(
    () => new Date(),
  ),
});

export const games = sqliteTable('games', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  slug: text('slug').notNull().unique(),
  description: text('description').notNull(),
  coverUrl: text('cover_url').notNull(),
  bannerUrl: text('banner_url').notNull(),
  status: text('status').notNull().default('normal'),
  platform: text('platform').notNull(),
  genres: text('genres', { mode: 'json' }).notNull(),
  developer: text('developer').notNull(),
  publisher: text('publisher').notNull(),
  releaseDate: integer('release_date').notNull(),
  sizeGB: real('size_gb').notNull(),
  version: text('version').notNull(),
  languages: text('languages').notNull(),
  os: text('os').notNull(),
  processor: text('processor').notNull(),
  memory: text('memory').notNull(),
  graphics: text('graphics').notNull(),
  storage: text('storage').notNull(),
  createdAt: integer('created_at').notNull(),
  updatedAt: integer('updated_at').notNull(),
  downloads: integer('downloads').default(0).notNull(),
  views: integer('views').default(0).notNull(),
  rating: real('rating').default(0).notNull(),
  tags: text('tags', { mode: 'json' }).default('[]').notNull(),
  gallery: text('gallery', { mode: 'json' }).default('[]').notNull(),
  downloadLinks: text('download_links', { mode: 'json' }).default('[]').notNull(),
}, (table) => ({
  slugIdx: uniqueIndex('games_slug_idx').on(table.slug),
  titleIdx: index('games_title_idx').on(table.title),
  createdAtIdx: index('games_created_at_idx').on(table.createdAt),
  statusIdx: index('games_status_idx').on(table.status),
  platformIdx: index('games_platform_idx').on(table.platform),
  downloadsIdx: index('games_downloads_idx').on(table.downloads),
  viewsIdx: index('games_views_idx').on(table.views),
}));

export const collectionsNew = sqliteTable('collections_new', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull().unique(),
  description: text('description').notNull(),
  coverUrl: text('cover_url').notNull(),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
});

export const collectionGames = sqliteTable('collection_games', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  collectionId: integer('collection_id').references(() => collectionsNew.id).notNull(),
  gameId: integer('game_id').references(() => games.id).notNull(),
});

export const gameCollections = sqliteTable('game_collections', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  gameId: integer('game_id').references(() => games.id).notNull(),
  collectionId: integer('collection_id').references(() => collections.id).notNull(),
  createdAt: text('created_at').notNull(),
});

export const reviews = sqliteTable('reviews', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  gameId: integer('game_id').references(() => games.id).notNull(),
  userId: text('user_id').references(() => user.id).notNull(),
  rating: integer('rating').notNull(),
  comment: text('comment'),
  createdAt: text('created_at').notNull(),
});