# 自审与质量审查报告（云枢 Console · UI 组件库复刻）

- 审查对象：`solution/components.js`、`styles.css`、`index.html`、`inputs/tokens.json`、`inputs/design-spec.md`、`tools/check_tokens.py`
- 审查方法：① `python tools/check_tokens.py` 令牌一致性；② Node DOM stub 执行 `components.js` 的 `?verify=1` 并触发 Modal 确认→Toast、Drawer 关闭；③ 逐组件代码走读；④ 合规走读。
- 审查结论：完成 2 项代码清理后，26/26 令牌一致、12/12 组件渲染、交互冒烟通过。

## 一、发现与处理

| 编号 | 级别 | 发现 | 处理 | 状态 |
|---|---|---|---|---|
| U-01 | 低 | `buildTag()` 中对 `closable.querySelector` 做了无意义赋值，易误导维护者 | 删除该行，关闭按钮改为直接取 `closable.children[1]` 并补 `aria-label="移除标签"` | 已修复 |
| U-02 | 低 | Modal/Drawer 依赖挂载到 `document.body` 后再用 `getElementById` 绑定事件，初版顺序在真实 DOM 下会取到 null | 已在自审中确认当前实现先 `appendChild` 到 body 再绑定（`buildModal`/`buildDrawer`），DOM stub 与真实浏览器语义一致 | 已确认无缺陷 |
| U-03 | 低 | 令牌校验脚本只比对值，不检查多余变量 | 已输出 `extra_css_variables` 字段，本次为空 | 已覆盖 |

## 二、组件走读要点
- Button：`.btn--primary/.btn--danger/.btn--ghost/[disabled]/.is-loading`；loading 时隐藏文字并显示旋转指示。
- Input：输入事件实时校验长度，<3 字符加 `.is-error` 并显示「名称至少 3 个字符」。
- Table：23 行合成数据，点击表头切换 `sortKey/sortDir`，`perPage=8`，共 3 页；表头带 `sorted-asc/sorted-desc` 类。
- Pagination：与表格共用 `render()`，边界按钮 `disabled`。
- Modal：遮罩点击/×/取消/Esc 关闭；Tab 在 × / 取消 / 确认 间循环；确认后 `toast('success','实例已创建')`。
- Drawer：`.drawer.is-open` 右侧滑出；× 关闭。
- Toast：`setTimeout` 3000ms 移除，info/success/error 三色。
- 无障碍：checkbox/radio/switch 使用原生 input + 自定义外观，保留 `:focus-visible` 与 `:disabled` 语义；Modal 有 `role="dialog"`、`aria-modal`、`aria-label`。

## 三、令牌与合规
- `tokens_checked=26`、`css_variables_found=26`、`missing=[]`、`mismatches=[]`、`extra=[]`、`diff=0`。
- 设计稿、令牌、合成数据（U001–U023）均为原创 CC0-1.0；代码 MIT；无第三方 UI 框架、CDN 或外链字体。

## 四、残余风险
- 自动化校验在 Node DOM stub 下完成，真实浏览器像素级还原度需人工按 `rubric.md` 视觉项走查；无真实用户数据。
