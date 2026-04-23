/**
 * ============================================================
 * 菜单交互脚本 - src/scripts/menu.js
 * ============================================================
 * 这个脚本为菜单按钮添加点击事件，实现移动端导航菜单的展开/收起
 *
 * 工作原理：
 * 1. 获取页面上的 .menu 按钮元素
 * 2. 监听按钮的 click 事件
 * 3. 每次点击时，切换 aria-expanded 属性的值（true/false）
 * 4. CSS 通过 :has(.menu[aria-expanded="true"]) 选择器来显示/隐藏导航
 *
 * 注意：这个 JavaScript 会被发送到浏览器中执行（客户端脚本）
 * 而 frontmatter 中的代码只在构建时执行（服务端代码）
 */

// 获取菜单按钮元素
const menu = document.querySelector('.menu');

// 添加点击事件监听器
menu?.addEventListener('click', () => {
  // 获取当前 aria-expanded 的值
  const isExpanded = menu.getAttribute('aria-expanded') === 'true';
  // 切换为相反的值（true 变 false，false 变 true）
  menu.setAttribute('aria-expanded', `${!isExpanded}`);
});
