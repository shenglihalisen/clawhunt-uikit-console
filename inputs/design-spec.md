# 设计规格：云枢 Console 后台 UI 组件库

全部令牌取自 `tokens.json`，CSS 变量命名为 `--{组}-{键}`（如 `--color-primary`、`--radius-md`、`--space-lg`、`--font-md`、`--shadow-sm`）。

| # | 组件 | 尺寸 / 关键规格 | 状态 |
|---|---|---|---|
| 1 | Button | 高 36px，padding 0 16px，radius-md，字号 font-md | default / hover / focus-visible / active / disabled / loading |
| 2 | Input | 高 36px，padding 0 12px，边框 color-border，focus 时 2px color-focus | default / focus / error / disabled |
| 3 | Select | 同 Input 高度，右侧自绘箭头（CSS 边框三角） | default / focus / disabled |
| 4 | Checkbox | 16×16，radius-sm，选中填充 color-primary 带对勾 | unchecked / checked / disabled |
| 5 | Radio | 16×16 圆形，选中内点 6px color-primary | unselected / selected / disabled |
| 6 | Switch | 40×22 圆角 pill，滑块 18px | off / on / disabled |
| 7 | Tag | 高 24px，padding 0 8px，radius-pill，4 种语义色 | default / primary / success / warning / danger / closable |
| 8 | Table | 表头高 40px 背景 color-bg，行高 44px，斑马纹 | default / sorted-asc / sorted-desc / hover |
| 9 | Pagination | 按钮 32×32，radius-md，当前页填充 color-primary | default / current / disabled |
| 10 | Modal | 宽 480px，radius-lg，shadow-md，遮罩 rgba(28,36,51,.45) | closed / open / closing(Esc) |
| 11 | Drawer | 宽 360px，右侧滑出，shadow-md | closed / open |
| 12 | Toast | 右上角堆叠，radius-md，shadow-md，3s 自动消失 | info / success / error |

断点：1440px 桌面三栏、768px 平板两栏、390px 手机单栏；组件在 390px 下不出现横向滚动。
