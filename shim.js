(() => {
  const session = window.sessionStorage;

  // Scope all storage writes to the current tab so real startpage data stays untouched.
  Object.defineProperty(window, 'localStorage', {
    value: session,
    configurable: true
  });

  // Block cross-tab storage events originating from the main site.
  window.addEventListener(
    'storage',
    (event) => {
      event.stopImmediatePropagation();
    },
    true
  );

  if (session.getItem('demo_seeded')) return;
  session.setItem('demo_seeded', '1');

  const isZh = navigator.language.toLowerCase().startsWith('zh');
  const initialData = {
    groups: [
      {
        id: 'demo-g-ai',
        name: 'AI',
        sites: [
          { id: 'demo-s-chatgpt', name: 'ChatGPT', url: 'https://chatgpt.com' },
          { id: 'demo-s-claude', name: 'Claude', url: 'https://claude.ai' },
          { id: 'demo-s-gemini', name: 'Gemini', url: 'https://gemini.google.com' },
          { id: 'demo-s-deepseek', name: 'DeepSeek', url: 'https://chat.deepseek.com' }
        ]
      },
      {
        id: 'demo-g-dev',
        name: isZh ? '开发与技术' : 'Developer',
        sites: [
          { id: 'demo-s-github', name: 'GitHub', url: 'https://github.com' },
          { id: 'demo-s-so', name: 'Stack Overflow', url: 'https://stackoverflow.com' },
          { id: 'demo-s-mdn', name: 'MDN Web Docs', url: 'https://developer.mozilla.org' },
          { id: 'demo-s-cloudflare', name: 'Cloudflare', url: 'https://www.cloudflare.com' }
        ]
      },
      {
        id: 'demo-g-productivity',
        name: isZh ? '效率与办公' : 'Productivity',
        sites: [
          { id: 'demo-s-notion', name: 'Notion', url: 'https://www.notion.so' },
          { id: 'demo-s-figma', name: 'Figma', url: 'https://www.figma.com' },
          { id: 'demo-s-gdrive', name: 'Google Drive', url: 'https://drive.google.com' },
          { id: 'demo-s-gmail', name: 'Gmail', url: 'https://mail.google.com' }
        ]
      },
      {
        id: 'demo-g-media',
        name: isZh ? '影音与娱乐' : 'Media & Entertainment',
        sites: [
          { id: 'demo-s-youtube', name: 'YouTube', url: 'https://www.youtube.com' },
          { id: 'demo-s-bilibili', name: 'Bilibili', url: 'https://www.bilibili.com' },
          { id: 'demo-s-spotify', name: 'Spotify', url: 'https://open.spotify.com' },
          { id: 'demo-s-steam', name: 'Steam', url: 'https://store.steampowered.com' }
        ]
      },
      {
        id: 'demo-g-community',
        name: isZh ? '社区与百科' : 'Community & Knowledge',
        sites: [
          { id: 'demo-s-wiki', name: 'Wikipedia', url: 'https://www.wikipedia.org' },
          { id: 'demo-s-reddit', name: 'Reddit', url: 'https://www.reddit.com' },
          { id: 'demo-s-x', name: 'X', url: 'https://x.com' },
          { id: 'demo-s-discord', name: 'Discord', url: 'https://discord.com' }
        ]
      }
    ]
  };

  session.setItem('nav_data', JSON.stringify(initialData));
})();
