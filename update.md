# Magic Tools Chrome 扩展版 v2.34.0

## 更新内容

### ✨ 新增

- 新增 **10 个「运维工具」应用**（工具总数 224 → 234，运维工具 27 → 37），全部纯前端本地计算、不联网：
  - **ss / netstat 输出解析**（SsNetstatParser）：解析 ss 与 netstat 输出，统计监听端口、连接状态分布、远端连接与进程占用，标出监听在通配地址的高危端口，支持按状态 / 端口 / IP / 进程筛选并导出 TSV
  - **网卡 Bond / Bridge / VLAN 配置生成**（BondBridgeVlanGenerator）：生成 Linux bond 模式、bridge 端口与 VLAN 子接口配置，含冲突校验与 nmcli / netplan / ifcfg / systemd-networkd 四种格式输出
  - **netplan 静态 IP 配置生成**（NetplanStaticIpGenerator）：多网卡 Netplan YAML，支持 IPv4 / IPv6 多地址、默认网关、DNS 与静态路由及校验
  - **Prometheus 存储容量估算**（PrometheusStorageCalc）：按活跃序列数、采集间隔、每样本字节、保留天数与磁盘余量估算 TSDB 磁盘需求与写入速率，生成启动参数、记录 / 告警规则与分析命令
  - **auditd 审计规则生成**（AuditdRulesGenerator）：文件 watch、syscall 与特权规则、全局控制项、风险检查与 augenrules / ausearch / aureport 命令
  - **Docker daemon.json 生成**（DockerDaemonJsonGenerator）：数据目录、日志驱动与轮转、网桥地址池、镜像加速、资源限制与安全选项，附带 JSON 校验
  - **Swap / ulimit 规划**（SwapUlimitPlanner）：按内存与场景规划 Swap 与 swappiness，按并发连接推算 nofile / nproc，输出 sysctl / limits.conf / systemd 限制并做风险检查
  - **服务器并发与带宽估算**（ServerConcurrencyCalc）：按日均 PV、单请求大小与峰值系数估算峰值 QPS、并发、带宽与服务器台数，附 Nginx / Tomcat 调优与压测命令
  - **端口规划表生成**（PortPlanningGenerator）：整理服务、协议、端口范围、节点与暴露范围，检测端口冲突与公网高危暴露，导出 Markdown / CSV
  - **TLS 安全配置生成**（TlsSecurityConfigGenerator）：Nginx / Apache 现代 TLS 1.2 / 1.3 档案、加密套件、HSTS、OCSP Stapling、HTTP/2、mTLS 与校验命令

### 🛠 体验优化

- 10 个新应用在应用中心显示 **NEW** 徽标；上个版本新增的 7 个「运维工具」应用撤下 NEW 徽标
- README 与官网页的工具总数同步为 **234**，「运维工具」分类数量同步为 **37** 并补充新工具简介

# Magic Tools Chrome 扩展版 v2.33.0

## 更新内容

### ✨ 新增

- 新增 **7 个「运维工具」应用**（工具总数 217 → 224，运维工具 20 → 27），全部纯前端本地计算、不联网：
  - **备份窗口与 RPO/RTO 计算**（BackupWindowCalc）：按数据量、压缩比、去重率、备份频率、全量周期与带宽估算全量 / 增量 / 差异备份耗时、还原链、实际 RPO / RTO、备份窗口占用与保留容量，附 3-2-1 检查清单与最小带宽建议
  - **磁盘 IOPS 性能估算**（DiskIopsCalc）：HDD / SAS / SATA SSD / NVMe 基线，RAID0·1·5·6·10·50·60 的读写并行度与写惩罚，随机 IOPS、顺序带宽、混合读写与重建时间
  - **fail2ban 配置生成**（Fail2banGenerator）：sshd / Nginx 等 Jail 预设，bantime / findtime / maxretry、封禁动作与 ignoreip 白名单，生成 `jail.local` 与验证 / 部署 / 解封命令，附风险检查
  - **防火墙规则生成**（FirewallGenerator）：按默认策略、SSH 限速与放行规则生成 iptables 或 nftables 脚本，支持端口 / 端口段 / 来源 / 协议、ICMP 与丢弃日志，附风险检查与持久化命令
  - **K8s 节点与 Pod 资源规划**（K8sResourceCalc）：按节点规格、系统预留、DaemonSet、Pod requests / limits 与副本数估算单节点可调度 Pod 数、最小与推荐节点数、资源利用率与瓶颈，附风险建议与 Deployment YAML
  - **日志容量与保留估算**（LogCapacityCalc）：按单机日日志量、节点数、压缩、副本、开销、分片与保留期估算集群容量与节点数，生成 Elasticsearch ILM / logrotate / Loki 配置与风险检查
  - **sudoers 配置生成**（SudoersGenerator）：按用户 / 组、主机、Runas 与命令白名单（或 ALL）生成 `/etc/sudoers.d` 片段，支持 NOPASSWD / NOEXEC / SETENV / LOG_INPUT 选项，附风险检查与 `visudo -c` 校验 / 部署命令

### 🛠 体验优化

- 7 个新应用在应用中心显示 **NEW** 徽标；上个版本新增的数独 / 奖状生成器 / 舒尔特方格撤下 NEW 徽标
- README 与官网页的工具总数同步为 **224**，「运维工具」分类数量同步为 **27** 并补充新工具简介

# Magic Tools Chrome 扩展版 v2.32.0

## 更新内容

### ✨ 新增

- 新增 **3 个应用**（工具总数 214 → 217）：
  - **数独**（Sudoku，「游戏」分类）：4×4 / 6×6 / 9×9 三种棋盘规格与四档难度；题目本机随机生成且保证唯一解，支持候选标记、提示、撤销、重复数字标红与同行 / 同列 / 同宫高亮，按规格与难度记录最佳用时，计时与自动存档，键盘 + 鼠标 / 触屏操作，全屏游玩
  - **奖状生成器**（CertificateGenerator，「生成器」分类）：12 套内置矢量底图模板（横向 / 竖向各 6 套），证书标题 / 获奖者 / 荣誉名称 / 事迹描述 / 颁发单位 / 日期可自定义，点击预览文字可直接编辑并与表单双向同步；支持上传自定义底图、印章图片或自动生成红色圆形文字印章，导出高清 PNG 或 A4 打印
  - **舒尔特方格**（SchulteGrid，「生成器」分类）：3×3–7×7 数字 / 字母随机方格，正序 / 倒序切换（保留当前排列），在线计时训练、错误计数与按规格 / 内容 / 顺序组合保存最佳成绩，隐藏已点击与中央注视点辅助，支持打印每页 1 / 2 / 4 张独立随机 A4 练习纸

### 🛠 体验优化

- 3 个新应用在应用中心显示 **NEW** 徽标；上个版本新增的 5 个「其它」工具（码率体积计算 / 媒体轨道信息 / 字幕时间轴偏移 / 大模型显存 / 景深计算器）撤下 NEW 徽标
- 设置中心「游戏」分区新增「数独」默认设置面板（默认棋盘规格 / 默认难度 / 高亮相同数字 / 高亮关联格 / 清空最佳纪录）
- README 与官网页的工具总数同步为 **217**，补充新增应用的分类数量与介绍

# Magic Tools Chrome 扩展版 v2.31.0

## 更新内容

### ✨ 新增

- 新增 **5 个「其它」分类工具**（全部纯前端本地计算，不联网）：
  - **码率体积计算**（BitrateCalc）：码率与体积双向换算 —— 正算由视频 / 音频码率 + 时长算文件体积与每小时体积，反算由目标体积算可用视频码率；内置 5 个常见档位（1080p H.264 / 1080p H.265 / 4K H.265 / 4K 高码率 / UHD 原盘），支持封装开销百分比、十进制 GB 与 GiB 折合
  - **媒体轨道信息**（MediaInfo）：本地只读解析 MP4 / MOV / MKV / WebM 的容器索引（只读索引不碰媒体数据，几十 GB 的文件也只需要读几 KB），展示容器概览与逐轨道信息（编码、分辨率、帧率、码率、色彩标记与 HDR 判定、声道 / 采样率、语言），可一键复制信息文本
  - **字幕时间轴偏移**（SubtitleShift）：给整条字幕时间轴加减偏移量（±0.5 / ±1 / ±5 秒快捷按钮），支持 SRT / VTT / ASS / SSA，可读 UTF-8 / GBK / 带 BOM 的文件，输出保持原格式与 BOM；起点负数截到 0、整条落到 0 之前则删除并在结果栏报告条数
  - **大模型显存**（LlmVram）：估算部署或微调大模型所需显存 —— 推理 = 权重 + KV Cache + 激活 / 框架开销 + 预留余量，训练再叠加梯度、AdamW 优化器状态与激活；内置 10 个模型预设（Llama / Qwen / GLM / Gemma），可选权重精度、KV 精度、上下文长度、并发序列数与 TP 多卡切分
  - **景深计算器**（DofCalc）：输入画幅、焦距、光圈与对焦距离，计算超焦距、前景深、后景深与总景深范围，附常用画幅参数参考表与公式说明
- 新增 **官网（docs/）**：浅色 / 深色显示模式切换、应用截图轮播、五种语言，本地用 `just docs` 预览

### 🛠 体验优化

- 5 个新工具在应用中心显示 **NEW** 徽标；上个版本新增的 **12 个运维工具**撤下 NEW 徽标
- README 与官网页的工具总数同步为 **214**，补充「其它 / 实用小工具」分类介绍

> 说明：Whois / MTR 查询依赖原生网络能力，Chrome 扩展沙箱无法实现，仍不提供。

# Magic Tools Chrome 扩展版 v2.30.0

## 更新内容

### ✨ 新增

- 新增「**运维工具**」分类（三语：运维工具 / 運維工具 / Ops Tools），侧边栏、应用中心、设置中心分类过滤同步支持
- 新增 **12 个运维工具**（全部纯前端本地计算，不联网）：
  - **配置生成**：配置生成器、Sysctl 参数生成、Systemd Unit 生成器、Fstab 生成与校验、sshd_config 生成器
  - **存储与文件系统**：LVM 规划计算器、文件系统配额估算、磁盘水位预估、lsblk 解析器
  - **权限与密钥**：SSH 密钥生成器（Ed25519 / RSA / ECDSA，浏览器 Web Crypto 本地生成 OpenSSH 密钥与指纹）、Umask 权限计算
  - **排障辅助**：dmesg 关键字过滤
- 设置中心新增「运维工具」分区（当前仅显示统一说明，暂无全局设置项）

### 🛠 体验优化

- 站长工具 / 实用小工具中偏运维的 8 个工具一并迁入「运维工具」分类：BDP 计算、NVR 存储计算、RAID 容量计算、Chmod 权限、iptables 规则、tc 限速规则、nginx 配置、htpasswd 生成
- 12 个新运维工具在应用中心显示 **NEW** 徽标；上个版本新增的网络 / 机房计算工具撤下 NEW 徽标
- 新增 `justfile`，用 `just` 统一管理开发、构建、测试与发版命令
- Release 说明改为取 `update.md` 顶部本次版本节，发布内容与开发内容一致

### 📝 文档

- README 补充「运维工具」分类介绍，上游版本同步为 v2.30.0

> 说明：Whois / MTR 查询依赖原生网络能力，Chrome 扩展沙箱无法实现，仍不提供。
