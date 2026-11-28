import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	define: {
		DEBUG_MODE: false,
	},
	test: {
		include: ['src/**/*.test.ts'],
		globals: true,
		// Fixture timestamps are written in US Pacific time
		env: { TZ: 'America/Los_Angeles' },
		alias: {
			// fileURLToPath decodes %20, so paths with spaces still resolve
			'webextension-polyfill': fileURLToPath(new URL('./src/utils/__mocks__/webextension-polyfill.ts', import.meta.url)),
		},
	},
});
