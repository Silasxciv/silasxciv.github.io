/* global hexo */

'use strict';

const path = require('path');

// Add comment
hexo.extend.filter.register('theme_inject', injects => {
  const config = hexo.theme.config.waline || {};
  if (!config.enable) return;

  if (!config.serverURL) {
    hexo.log.warn('waline.serverURL can\'t be null.');
    return;
  }

  injects.head.raw('waline_css', '<link rel="stylesheet" href="{{ url_for(theme.css) }}/waline.css">', {});

  injects.comment.raw('waline', '<div class="comments" id="waline"></div>', {}, { cache: true });

  injects.bodyEnd.file('waline', path.join(hexo.theme_dir, 'layout/_third-party/comments/waline.njk'));

});
