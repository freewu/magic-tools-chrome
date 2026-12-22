# Magic Tools Chrome 扩展版 - 开发 / 构建 / 发布脚本 (just)
#
# 前置依赖:
#   - Node.js 18+ 与 npm (构建 React 页面 + 打包扩展)
#   - just            (本命令运行器)
#   - git             (提交 / 打 tag 触发发布)
#
# 快速上手:
#   just              -> 显示用法帮助 (默认)
#   just install      -> 安装依赖
#   just dev          -> 开发服务器 http://localhost:1212 (无 chrome.* API)
#   just build        -> 构建扩展产物到 dist/
#   just package      -> 构建并打成 zip 到 release/
#   just docs         -> 本地预览 docs/ 官网 http://localhost:8080
#   just check        -> 类型检查 + 构建 (提交前自检)
#   just test         -> 全量测试 (耗时较长)
#   just test-app X   -> 只跑某个 / 某些工具的测试, 如 `just test-app Base64`

set quiet := false

# 当前版本号 (取自 package.json, 用于 help 展示; 发版时需与 manifest.json 一致)
version := `node -p "require('./package.json').version"`

# --- 命令解析 (Windows 适配, 勿删) --------------------------------------------
# just 在 Windows 上用 PATH 里的 `sh` 执行 recipe (本机可能是 Cygwin 的 sh)。Node 安装目录
# 里的 `npm` / `npx` 是**无扩展名的 bash 包装脚本**, 而 PATH 里的 `bash` 可能命中 WSL 启动器
# C:\Windows\System32\bash.exe, 结果报:
#   /bin/bash: /cygdrive/d/env/nodejs/npm: No such file or directory  (exit 127)
# => Windows 上统一走 `.cmd` 版本 (原生批处理, 不经过 bash)。
npm := if os() == "windows" { "npm.cmd" } else { "npm" }
npx := if os() == "windows" { "npx.cmd" } else { "npx" }

# 默认命令: 显示用法帮助
default: help

# 显示用法帮助 (默认命令)
help:
    @echo Magic Tools Chrome Extension v{{version}} - 开发 / 构建 / 发布脚本
    @echo 用法: just COMMAND ARGS - 详细说明见 README.md 或 just --dump
    @just --list

# 安装依赖 (有 package-lock.json 时走 npm ci)
install:
    {{npm}} ci

# 开发服务器: http://localhost:1212 (无 chrome.* API, 仅调试纯前端逻辑)
dev:
    {{npm}} run dev

# 构建扩展产物到 dist/ (即可在 chrome://extensions 加载的目录)
build:
    {{npm}} run build

# 构建并打 zip 到 release/ (会校验 package.json 与 manifest.json 版本一致)
package:
    {{npm}} run package

# 本地预览构建产物 (http://localhost:4173)
preview:
    {{npm}} run preview

# 本地预览 docs/ 官网 (http://localhost:8080, 零依赖静态服务器)
docs port="8080":
    node scripts/serve-docs.mjs {{port}}

# TypeScript 类型检查
typecheck:
    {{npm}} run typecheck

# 提交前自检: 类型检查 + 构建
check: typecheck build

# 全量单元测试 (387 个测试文件, 耗时较长; 提交前 / 改动涉及全局注册表或公共库时跑)
test:
    {{npm}} test

# 只跑指定工具的测试 (按路径子串匹配), 如 `just test-app Base64` 或 `just test-app "Base64 Hash"`
test-app app:
    {{npm}} test '--' {{app}}

# 清理构建产物与缓存 (dist/ release/ .jest-cache *.tsbuildinfo)
clean:
    node -e "for (const p of ['dist', 'release', '.jest-cache', 'tsconfig.tsbuildinfo']) require('node:fs').rmSync(p, { recursive: true, force: true });"

# 提交全部改动并推送 (需先通过 just check / just test)
# 用法: just commit "feat: add new tool"
commit msg:
    git add -A
    git commit -m "{{msg}}"
    git push origin HEAD

# 发版: 校验版本号三处一致 (参数 / package.json / manifest.json), 提交改动并打 tag 推送
# 推送 tag 会触发 .github/workflows/release.yml 自动构建并创建 GitHub Release,
# Release 正文取自 update.md 顶部本次版本节 (标题 `# Magic Tools Chrome 扩展版 vX.Y.Z`)
# 用法: 先写好 update.md 并改好 package.json 与 src/public/manifest.json 的版本号, 再 `just tag 2.27.0`
tag v:
    @node -e "const fs=require('node:fs');const want=process.argv[1].replace(/^v/,'');const pkg=require('./package.json').version;const man=JSON.parse(fs.readFileSync('src/public/manifest.json','utf8')).version;if(want!==pkg||want!==man){console.error('版本号不一致: tag='+want+' package.json='+pkg+' manifest.json='+man);process.exit(1)}" {{v}}
    git add -A
    git commit -m "chore(release): v{{ replace(v, "v", "") }}"
    git tag v{{ replace(v, "v", "") }}
    git push origin HEAD
    git push origin v{{ replace(v, "v", "") }}
