// @ts-check
import { defineConfig } from 'astro/config';

import preact from '@astrojs/preact';

// https://astro.build/config
export default defineConfig({
  // 站点 URL：RSS 订阅源需要这个配置来生成完整的链接
  // 请将其替换为你实际部署后的网站地址
  site: 'https://example.com',

  integrations: [preact()],
});