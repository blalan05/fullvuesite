import { defineEnvVars } from '@sveltejs/kit/env';

// Both variables are optional at startup: each API route checks for them and
// falls back when either is unset (see .env.example).
export const variables = defineEnvVars({
	FOUNDTECH_DASH_URL: { schema: (input) => input },
	FOUNDTECH_DASH_API_KEY: { schema: (input) => input }
});
