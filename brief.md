# 原始需求：云枢 Console 后台 UI 组件库设计稿复刻（Visual Coding 参考设计复刻 · 专家）

## 委托背景
某 SaaS 厂商要把一套后台控制台设计稿交给前端团队实现为可复用的原生组件库：以设计令牌（tokens.json）和矢量设计稿（reference.svg）为准，像素级复刻 12 类基础组件及其交互状态，并提供一个组件展示验收页，供设计走查与自动化令牌校验。不允许引入任何第三方 UI 框架或外链字体。

## 功能需求（R1–R12）
| 编号 | 需求 | 判定方式 |
|---|---|---|
| R1 | 设计令牌驱动：26 个令牌以 CSS 变量声明在 `:root` | `python tools/check_tokens.py` 输出 diff=0、passed=true |
| R2 | Button：default/primary/danger/ghost 变体与 disabled/loading 状态 | 页面按钮齐全，loading 有旋转指示 |
| R3 | Input：default/focus/error/disabled，输入少于 3 字符显示错误文案 | 输入触发校验 |
| R4 | Select：原生 select 样式化 + 禁用态 | 页面可见 |
| R5 | Checkbox / Radio / Switch：三种状态各自可见可操作 | 页面可见、可切换 |
| R6 | Tag：default/primary/success/warning/danger 与可关闭标签 | 点击 × 标签消失 |
| R7 | Table：23 行合成数据、点击表头切换升/降序、每页 8 行 | 表头排序、tbody 行数=8 |
| R8 | Pagination：与表格联动，上一页/下一页在边界禁用 | 共 3 页，切页后 tbody 更新 |
| R9 | Modal：打开/关闭、Esc 关闭、Tab 焦点陷阱、确认后触发 Toast | 键盘与按钮操作 |
| R10 | Drawer：右侧滑出/关闭 | 点击按钮与 × |
| R11 | Toast：info/success/error 三色，3 秒自动消失 | 点击三个按钮各出现一条 |
| R12 | 1440 / 768 / 390 三档宽度无横向溢出 | 响应式检查；`?verify=1` 输出 12 组件 |

## 三轮演进
1. **v0.1**：令牌与静态版式（Button/Input/Select/Tag 静态复刻）。
2. **v0.2**：交互状态与数据组件（Checkbox/Radio/Switch/Table/Pagination）。
3. **v0.3**：浮层与反馈（Modal/Drawer/Toast）、键盘可达、响应式与 `?verify=1` 自动验收。

## 合规边界
设计稿、令牌与合成数据（U001–U023 等虚构记录）均为本次原创，不含真实用户信息、生产数据、有效凭证或第三方受限素材；授权覆盖 AI 模型训练与评测并允许改写加工。
