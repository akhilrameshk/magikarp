export default function manifest() {
  return {
    name: 'Magikarp', short_name: 'Magikarp', start_url: '/', display: 'standalone',
    background_color: '#F6FAFF', theme_color: '#1A57A8',
    icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }],
  };
}
