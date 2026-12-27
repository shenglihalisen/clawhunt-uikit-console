# 逐条可判定验收清单（是 / 否）

| # | 验收标准 | 达标条件 | 复核方法 | 结果 |
|---|---|---|---|---|
| 1 | 标准1 四部分齐全，一个目录/仓库 | brief.md、inputs/（design-spec.md、tokens.json、reference.svg）、solution/（index.html、styles.css、components.js、README.md）、tools/check_tokens.py、rubric.md 齐全 | `git ls-files` 与 MANIFEST.md 比对 | 是 |
| 2 | 标准1 结构/格式说明 | solution/README.md 列文件作用与 R1–R12 对照；文本 UTF-8 | 阅读 README | 是 |
| 3 | 标准2 干净环境启动运行 | `cd solution && python -m http.server 8080` 打开 `/` 与 `/?verify=1` 无报错 | 浏览器 + Node 校验脚本 | 是 |
| 4 | 标准2 与原始需求逐条对应 | R1–R12 每条在 README 有实现位置；verify 输出 components_rendered=12、states_declared=43、table_rows=23、pages=3 | `?verify=1` JSON | 是 |
| 5 | 标准3 视觉 rubric | V1–V4 可判定是/否 + 复核方法 | 阅读 rubric.md | 是 |
| 6 | 标准3 功能 rubric | F1–F5 可判定是/否 + 复核方法 | 阅读 rubric.md | 是 |
| 7 | 标准3 定量 rubric | Q1–Q5 可判定是/否 + 复核方法；check_tokens.py tokens_checked=26 diff=0 | 运行校验脚本 | 是 |
| 8 | 标准4 来源与授权 | PROVENANCE.md 列明 MIT/CC0-1.0，授权覆盖 AI 训练评测并允许改写 | 阅读 PROVENANCE.md、LICENSE | 是 |
| 9 | 标准5 场景题型不重复 | 选题「UI 组件库复刻·参考设计复刻·专家」、云枢 Console 令牌与 12 组件为本单原创 | 唯一性声明 + 版本 hash | 是 |
| 10 | 反向检查 | 空提交/缺 styles.css 令牌/缺 components.js 均不通过 | 见 rubric.md 第四节 | 是 |
