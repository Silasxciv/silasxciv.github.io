/* global NexT, CONFIG */

const WALINE_OPTION_KEYS = [
  'lang',
  'dark',
  'emoji',
  'reaction',
  'meta',
  'requiredMeta',
  'login',
  'commentSorting',
  'pageSize',
  'wordLimit',
  'recaptchaV3Key',
  'turnstileKey'
];

document.addEventListener('page:loaded', async () => {
  if (!CONFIG.page.comments) return;

  const container = document.querySelector('#waline');
  if (!container) return;

  await NexT.utils.loadComments('#waline');

  const config = CONFIG.waline || {};
  const options = {
    el: container,
    serverURL: config.serverURL,
    path: config.path || location.pathname
  };

  WALINE_OPTION_KEYS.forEach(key => {
    const value = config[key];
    if (value !== undefined && value !== null && value !== '') options[key] = value;
  });

  const { init } = await import('./waline.client.js');

  if (window.__nextWaline) {
    window.__nextWaline.destroy?.();
  }
  window.__nextWaline = init(options);
});
