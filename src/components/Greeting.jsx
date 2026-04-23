/**
 * ============================================================
 * 问候组件 - src/components/Greeting.jsx
 * ============================================================
 * 这是一个 Preact 组件（不是 Astro 组件！）
 * 文件扩展名是 .jsx，使用 Preact/JSX 语法
 *
 * 与 Astro 组件的区别：
 * - Astro 组件 (.astro)：在构建时渲染为静态 HTML，不发送 JS 到浏览器
 * - Preact 组件 (.jsx)：可以被"注水"(hydrate)，在浏览器中运行交互逻辑
 *
 * 这个组件会随机显示一条欢迎消息，点击按钮可以切换
 *
 * 使用方式（在 .astro 文件中）：
 * <Greeting client:load messages={["Hi", "Hello", "Hey"]} />
 *
 * client:load 指令告诉 Astro 在页面加载时将此组件的 JS 发送到浏览器
 * 没有 client: 指令时，组件只渲染静态 HTML，按钮不会工作
 */

// 从 preact/hooks 导入 useState hook（用于管理组件状态）
import { useState } from 'preact/hooks';

/**
 * Greeting 组件
 * @param {Object} props - 组件属性
 * @param {string[]} props.messages - 欢迎消息数组
 */
export default function Greeting({ messages }) {
  // 随机选择一条消息的函数
  const randomMessage = () =>
    messages[Math.floor(Math.random() * messages.length)];

  // useState 创建一个状态变量 greeting，初始值为 messages[0]
  // setGreeting 是更新状态的函数
  const [greeting, setGreeting] = useState(messages[0]);

  return (
    <div>
      {/* 显示当前欢迎消息 */}
      <h3>{greeting}！感谢来访！</h3>
      {/* 点击按钮时，随机选择一条新消息 */}
      <button onClick={() => setGreeting(randomMessage())}>
        新的欢迎语
      </button>
    </div>
  );
}
