# 云枢 Console · 参考成品构建与启动说明

纯原生 HTML5 + CSS 自定义属性 + Vanilla JS，零 npm、零构建步骤、零外部素材。

## 启动
```sh
cd solution
python -m http.server 8080
# 交互展示：  http://127.0.0.1:8080/
# 自动验收：  http://127.0.0.1:8080/?verify=1   → 页面顶部 #verify-result 输出 JSON
```

## 文件
| 文件 | 作用 |
|---|---|
| `index.html` | 顶栏 + 组件画廊挂载点 `#gallery` + 验收输出 `#verify-result` |
| `styles.css` | `:root` 26 个设计令牌 + 12 类组件样式 + 1100px/720px/420px 响应式断点 |
| `components.js` | 12 类组件构建器、Table 排序分页、Modal 焦点陷阱、Drawer、Toast、`verify()` |
| `../tools/check_tokens.py` | 独立校验脚本：`inputs/tokens.json` ↔ `styles.css` 的 `:root` 变量逐项比对 |

## 需求对照（R1–R12）
| 需求 | 实现位置 |
|---|---|
| R1 令牌驱动 | `styles.css` `:root`；`tools/check_tokens.py` 输出 26/26 一致 |
| R2 Button | `buildButton()`：`.btn`、`.btn--primary`、`.btn--danger`、`.btn--ghost`、`[disabled]`、`.is-loading` |
| R3 Input | `buildInput()`：`.input`、`.is-error`、校验事件 |
| R4 Select | `buildSelect()`：`.select`、`:disabled` |
| R5 Checkbox/Radio/Switch | `buildCheckbox()`、`buildRadio()`、`buildSwitch()` |
| R6 Tag | `buildTag()`：5 种语义色 + `.tag__close` 关闭 |
| R7 Table | `buildTable()`：`ROWS` 23 行，点击 `th` 切换 `sortKey/sortDir`，`perPage=8` |
| R8 Pagination | `render()` 内生成 `.page-btn`，边界 `disabled`，与 Table 联动 |
| R9 Modal | `buildModal()`：`.overlay[hidden]`、Esc、Tab 循环、确认触发 `toast('success', …)` |
| R10 Drawer | `buildDrawer()`：`.drawer.is-open` 右侧滑出 |
| R11 Toast | `toast(type, text)`：`.toast--info/success/error`，`setTimeout` 3000ms 移除 |
| R12 响应式 | `@media (max-width:1100px/720px/420px)` |

## 验收输出字段
`components_expected=12, components_rendered=12, component_names[12], states_declared=43, table_rows=23, per_page=8, pages=3, external_requests=0, console_errors=0`
