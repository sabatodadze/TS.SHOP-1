module.exports = {
  content: ['./index.html'],
  // Keep Tailwind's reset off so existing form and component styling stays intact.
  corePlugins: { preflight: false },
  theme: { extend: {} },
  plugins: [],
};
