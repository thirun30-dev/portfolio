import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// Social previews need absolute URLs. Set SITE_URL (in the environment or a
// .env file, e.g. SITE_URL=https://example.com) and the build rewrites the
// og:url and og:image tags in index.html to full addresses.
function absoluteSocialUrls(siteUrl, base) {
  return {
    name: 'absolute-social-urls',
    apply: 'build',
    transformIndexHtml(html) {
      if (!siteUrl) {
        console.warn('\n[social] SITE_URL is not set: og:image stays relative, so link previews will have no picture.\n');
        return html;
      }
      const site = siteUrl.replace(/\/+$/, '');
      // Vite may already have prefixed the base path; SITE_URL includes it.
      const prefix = base.replace(/\/+$/, '');
      return html.replace(
        /(<meta property="og:(?:url|image)" content=")(\/[^"]*)"/g,
        (_, start, path) => {
          const local = prefix && path.startsWith(`${prefix}/`) ? path.slice(prefix.length) : path;
          return `${start}${site}${local}"`;
        },
      );
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    // BASE_PATH is the folder the site is served from: '/' locally,
    // '/portfolio/' on GitHub Pages (set by the deploy workflow).
    base: env.BASE_PATH || '/',
    plugins: [react(), absoluteSocialUrls(env.SITE_URL, env.BASE_PATH || '/')],
  };
});
