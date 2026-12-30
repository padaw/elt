import { getAbout } from '$lib/server/content.js';

export const load = () => ({ about: getAbout() });
