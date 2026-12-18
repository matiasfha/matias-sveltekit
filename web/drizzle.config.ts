import { defineConfig } from 'drizzle-kit';

// Generate migrations with `pnpm db:generate`; apply them with `pnpm db:migrate`.
export default defineConfig({
	schema: './src/lib/server/db/schema.ts',
	out: './drizzle',
	dialect: 'postgresql'
});
