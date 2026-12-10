import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// Social previews need absolute URLs. Set SITE_URL (in the environment or a
// .env file, e.g. SITE_URL=https://example.com) and the build rewrites the
// og:url and og:image tags in index.html to full addresses.
function absoluteSocialUrls(siteUrl) {
  return {
    name: 'absolute-social-urls',
    apply: 'build',
    transformIndexHtml(html) {
      if (!siteUrl) {
        console.warn('\n[social] SITE_URL is not set: og:image stays relative, so link previews will have no picture.\n');
        return html;
      }
      const base = siteUrl.replace(/\/+$/, '');
      return html.replace(
        /(<meta property="og:(?:url|image)" content=")(\/[^"]*)"/g,
        (_, start, path) => `${start}${base}${path}"`,
      );
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react(), absoluteSocialUrls(env.SITE_URL)],
  };
});
