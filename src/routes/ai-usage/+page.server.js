import { getAI } from '$lib/server/content.js';

export const load = () => ({ about: getAI() });
