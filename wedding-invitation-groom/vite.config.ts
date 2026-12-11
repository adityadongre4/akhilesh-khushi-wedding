import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const inviteVariant = process.env.VITE_INVITE_VARIANT ?? env.VITE_INVITE_VARIANT;
  const isGeneralInvite = inviteVariant === 'general';

  const socialTitle = isGeneralInvite
    ? 'Akhilesh & Khushi | Wedding Invitation'
    : 'Akhilesh Chawla & Khushi Raichandani | Wedding Invitation';
  const socialDescription = isGeneralInvite
    ? 'The Chawla and Raichandani families invite you to celebrate Akhilesh and Khushi on 18 January 2027 at Samardha Jungle Resort, Bhopal.'
    : 'Join the Chawla and Raichandani families for the wedding celebrations of Akhilesh Chawla and Khushi Raichandani on 17–18 January 2027 at Samardha Jungle Resort, Bhopal.';
  const inviteHost = isGeneralInvite ? 'akhil-khushi-wedding' : 'akhilesh-khushi-wedding';
  const socialUrl = 'https://' + inviteHost + '.pages.dev/';
  const socialImage = socialUrl + 'couple.webp';

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'wedding-social-metadata',
        transformIndexHtml(html) {
          return html
            .replaceAll('__INVITE_TITLE__', socialTitle)
            .replaceAll('__INVITE_DESCRIPTION__', socialDescription)
            .replaceAll('__INVITE_IMAGE__', socialImage)
            .replaceAll('__INVITE_URL__', socialUrl);
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env VAR.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
