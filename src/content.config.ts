/**
 * ============================================================
 * 内容集合配置 - src/content.config.ts
 * ============================================================
 * 这个文件定义了博客文章的"模式"(schema)
 * 模式规定了每篇文章必须包含哪些字段，以及字段的类型
 *
 * 内容集合的优势：
 * 1. 类型安全：TypeScript 会自动检查 frontmatter 字段
 * 2. 错误提示：缺少必要字段时会给出明确的错误信息
 * 3. 编辑器支持：自动补全和类型提示
 * 4. 更强大的数据获取 API
 */

// 导入 glob 加载器（用于匹配文件）
import { glob } from "astro/loaders";

// 从 astro:content 导入工具函数
import { defineCollection } from "astro:content";

// 导入 Zod（TypeScript 模式声明和验证库）
import { z } from "astro/zod";

/**
 * 定义 blog 集合
 * loader: 指定从哪里加载文件（src/blog 目录下的 .md 文件）
 * schema: 定义 frontmatter 的结构和类型
 */
const blog = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: "./content" }),
  schema: z.object({
    title: z.string(),           // 文章标题（字符串）
    pubDate: z.date(),           // 发布日期（日期类型）
    description: z.string(),     // 文章描述（字符串）
    author: z.string(),          // 作者（字符串）
    image: z.object({            // 图片（对象）
      url: z.string(),           // 图片 URL
      alt: z.string(),           // 图片描述
    }).optional(),
    tags: z.array(z.string()),   // 标签（字符串数组）
  }),
});

// 导出 collections 对象，注册所有集合
export const collections = { blog };
