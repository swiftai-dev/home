// @ts-check
import { defineConfig } from 'astro/config';

const site = process.env.SITE_URL ?? 'https://swiftai-dev.github.io';
const base = process.env.SITE_BASE_PATH ?? '/home';

export default defineConfig({ site, base });
