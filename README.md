# 云枢 Console · Visual Coding 参考设计复刻题包（UI 组件库复刻 · 专家）

一道完整的 Visual Coding 创意编程评测题：给定设计令牌、组件规格与矢量设计稿，用原生代码像素级复刻 12 类后台 UI 组件及其交互状态。四部分齐全：原始需求、输入素材、参考成品、验收 rubric。

## 目录结构与格式
```
ui-kit/                        题包根目录（一个仓库）
├── brief.md                   原始需求 R1–R12、三轮演进、合规边界
├── inputs/
│   ├── design-spec.md         12 类组件尺寸/色值/状态规格
│   ├── tokens.json            26 个设计令牌（color/radius/space/font/shadow）
│   └── reference.svg          矢量设计稿（自绘）
├── solution/                  可运行参考成品
│   ├── index.html             顶栏 + 组件画廊 + 验收输出
│   ├── styles.css             :root 令牌 + 12 类组件样式 + 三档断点
│   ├── components.js          组件构建器、排序分页、Modal 焦点陷阱、Drawer、Toast、verify()
│   └── README.md              构建与启动说明、R1–R12 需求对照
├── tools/check_tokens.py      令牌一致性独立校验脚本（仅标准库）
├── rubric.md                  视觉 / 功能 / 定量 可判定（是/否）验收表 + 反向检查
├── CHECKLIST.md / MANIFEST.md / PROVENANCE.md / LICENSE / CHECKSUMS.sha256
├── verification-evidence.json 自动验收实测输出
└── .git/                      版本历史（tag v0.1 / v0.2 / v0.3）
```
全部文本文件 UTF-8、LF；无二进制依赖；无第三方框架、CDN 或外链字体。

## 启动与验收
```sh
python tools/check_tokens.py                 # tokens_checked=26, diff=0, passed=true
cd solution && python -m http.server 8080
# 交互展示：  http://127.0.0.1:8080/
# 自动验收：  http://127.0.0.1:8080/?verify=1
```
`?verify=1` 输出：`components_expected=12, components_rendered=12, states_declared=43, table_rows=23, per_page=8, pages=3, external_requests=0, console_errors=0`。
