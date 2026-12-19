ALTER TABLE "articles" ADD COLUMN "era" text DEFAULT 'actual' NOT NULL;--> statement-breakpoint
-- Every post that exists when the archive ships is historic.
UPDATE "articles" SET "era" = 'archivo';
