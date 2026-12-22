import { pgTable, text, boolean, timestamp, integer } from 'drizzle-orm/pg-core';

// --- Articles Table ---
// Dates stay as ISO strings (as in the original SQLite schema) so consumers don't change.
// An article is public when status = 'published' AND published_at <= now (future = scheduled).
export const articles = pgTable('articles', {
	id: text('id').primaryKey(),
	slug: text('slug').notNull().unique(),
	title: text('title').notNull(),
	description: text('description').notNull().default(''),
	content: text('content').notNull(),
	banner: text('banner'),
	bannerCredit: text('banner_credit'), // who made the cover photo, e.g. 'Jane Doe en Unsplash'
	bannerCreditUrl: text('banner_credit_url'), // link to the photo's page, for the credit
	tags: text('tags').notNull().default('[]'), // JSON string array of tags/keywords
	lang: text('lang').notNull().default('es'), // 'es' | 'en'
	theme: text('theme'), // one of THEMES in $lib/site (current posts); null for the archive
	series: text('series'), // series name shared by its posts, e.g. 'Ley 21.719'
	seriesPart: integer('series_part'), // 1-based position in the series
	era: text('era').notNull().default('actual'), // 'actual' | 'archivo' (historic posts, shown under /blog/archivo)
	status: text('status').notNull().default('draft'), // 'draft' | 'published'
	publishedAt: text('published_at').notNull(),
	updatedAt: text('updated_at'),
	readingTime: text('reading_time'),
	canonical: text('canonical'),
	translationId: text('translation_id'), // shared id between translated versions
	featured: boolean('featured').default(false),
	youtubeUrl: text('youtube_url'), // the week's video, shown at the top of the post
	shortUrl: text('short_url'), // the post's YouTube Short, shown on the post and on /links
	previewToken: text('preview_token'), // secret for the shareable draft preview link
	kitBroadcastId: text('kit_broadcast_id') // Kit draft created from this post
});

// --- Better Auth Tables ---
export const user = pgTable('user', {
	id: text('id').primaryKey(),
	name: text('name').notNull(),
	email: text('email').notNull().unique(),
	emailVerified: boolean('email_verified').notNull().default(false),
	image: text('image'),
	role: text('role').notNull().default('user'),
	createdAt: timestamp('created_at').notNull(),
	updatedAt: timestamp('updated_at').notNull()
});

export const session = pgTable('session', {
	id: text('id').primaryKey(),
	expiresAt: timestamp('expires_at').notNull(),
	token: text('token').notNull().unique(),
	createdAt: timestamp('created_at').notNull(),
	updatedAt: timestamp('updated_at').notNull(),
	ipAddress: text('ip_address'),
	userAgent: text('user_agent'),
	userId: text('user_id')
		.notNull()
		.references(() => user.id, { onDelete: 'cascade' })
});

export const account = pgTable('account', {
	id: text('id').primaryKey(),
	accountId: text('account_id').notNull(),
	providerId: text('provider_id').notNull(),
	userId: text('user_id')
		.notNull()
		.references(() => user.id, { onDelete: 'cascade' }),
	accessToken: text('access_token'),
	refreshToken: text('refresh_token'),
	idToken: text('id_token'),
	accessTokenExpiresAt: timestamp('access_token_expires_at'),
	refreshTokenExpiresAt: timestamp('refresh_token_expires_at'),
	scope: text('scope'),
	password: text('password'),
	createdAt: timestamp('created_at').notNull(),
	updatedAt: timestamp('updated_at').notNull()
});

export const verification = pgTable('verification', {
	id: text('id').primaryKey(),
	identifier: text('identifier').notNull(),
	value: text('value').notNull(),
	expiresAt: timestamp('expires_at').notNull(),
	createdAt: timestamp('created_at'),
	updatedAt: timestamp('updated_at')
});

export type Article = typeof articles.$inferSelect;
export type NewArticle = typeof articles.$inferInsert;
