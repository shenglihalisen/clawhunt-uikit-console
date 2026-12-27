# 验收 rubric（可判定 是 / 否）

## 一、视觉（Visual）
| 编号 | 达标条件（是/否） | 复核方法 |
|---|---|---|
| V1 | 12 类组件在展示页全部可见，无重叠、无截断 | 打开 `/` 截图，数 `[data-component]` 节点 = 12 |
| V2 | 颜色、圆角、间距、字号、阴影与 `inputs/tokens.json` 完全一致 | `python tools/check_tokens.py` → diff=0 |
| V3 | Button 变体（primary/default/danger/ghost）与 disabled/loading 视觉可区分；Input 错误态红边；Tag 5 种语义色 | 对照 `inputs/reference.svg` 截图 |
| V4 | 1440 / 768 / 390 三档宽度无横向溢出、无面板重叠 | 浏览器响应式模式三档截图 |

## 二、功能（Functional）
| 编号 | 达标条件（是/否） | 复核方法 |
|---|---|---|
| F1 | 输入框输入 ≥3 字符错误提示消失，<3 字符显示「名称至少 3 个字符」且加 `.is-error` | 键入 "ab" / "abc" 观察 |
| F2 | 点击 Table 表头在 sorted-asc / sorted-desc 间切换，行顺序随之变化 | 点击「名称」表头两次 |
| F3 | 分页共 3 页，每页 8 行；首页「‹」禁用、末页「›」禁用；切页后 tbody 更新 | 点击页码与前后按钮 |
| F4 | 点击「打开 Modal」出现遮罩对话框；Esc 或「取消」关闭；Tab 焦点在 × / 取消 / 确认 间循环；「确认创建」触发成功 Toast | 键盘与按钮操作 |
| F5 | 点击「打开 Drawer」右侧滑出，点 × 关闭；三个 Toast 按钮分别出现 info/success/error 且 3 秒后消失；可关闭 Tag 点击后消失 | 逐项点击 |

## 三、定量（Quantitative）
| 编号 | 达标条件（是/否） | 复核方法 |
|---|---|---|
| Q1 | `tokens_checked = 26`，`diff = 0`，`passed = true` | `python tools/check_tokens.py` |
| Q2 | `components_rendered = 12`，`components_expected = 12`，`states_declared = 43` | `?verify=1` 输出 JSON |
| Q3 | `table_rows = 23`，`per_page = 8`，`pages = 3` | `?verify=1` 输出 JSON |
| Q4 | `external_requests = 0`，`console_errors = 0` | `?verify=1` 输出 + DevTools Network/Console |
| Q5 | 全站零第三方框架与 CDN：solution/ 下仅 3 个源码文件 | `git ls-files solution` |

## 四、反向检查（空提交 / 不完整实现不通过）
- 删除 `styles.css` 的 `:root`：`check_tokens.py` 输出 missing 非空、diff>0、passed=false → 不通过。
- 改动任一令牌值（如 `--color-primary: #000`）：mismatches 非空 → 不通过。
- 删除 `components.js`：`?verify=1` 无输出，`components_rendered=0` → 不通过。
- 只渲染 11 个组件：`components_rendered=11 ≠ 12` → 不通过。
