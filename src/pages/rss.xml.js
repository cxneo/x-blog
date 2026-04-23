/**
 * ============================================================
 * RSS 订阅源 - src/pages/rss.xml.js
 * ============================================================
 * 这个文件会生成一个 RSS 订阅源（XML 格式）
 * 用户可以通过 RSS 阅读器订阅你的博客，获取新文章通知
 *
 * 访问地址：http://localhost:4321/rss.xml
 *
 * 工作原理：
 * 1. 使用 @astrojs/rss 包生成标准的 RSS XML 文档
 * 2. import.meta.glob() 获取所有 .md 文件
 * 3. pagesGlobToRssItems() 将文件信息转换为 RSS 格式
 */

import rss, { pagesGlobToRssItems } from '@astrojs/rss';

/**
 * GET 函数是 Astro 的 API 端点
 * context 参数包含站点信息（如 site URL）
 */
export async function GET(context) {
  return rss({
    // 博客标题
    title: 'Astro Learner | Blog',
    // 博客描述
    description: 'My journey learning Astro',
    // 站点 URL（在 astro.config.mjs 中配置）
    site: context.site,
    // 将所有 .md 文件转换为 RSS 项目
    items: await pagesGlobToRssItems(import.meta.glob('./**/*.md')),
    // 自定义数据：指定语言
    customData: `<language>zh-cn</language>`,
  });
}
