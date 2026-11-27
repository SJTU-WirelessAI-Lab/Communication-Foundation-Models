# 通信基座模型索引 · Communication Foundation Models

面向**无线接入网（RAN）中的人工智能大模型**研究，系统汇编 2024 年以来公开发表的
**原生无线大模型**与**预训练大模型适配**两类工作，统一给出**发表时间、第一作者单位、
输入表征、注意力架构、位置编码、训练数据与规模、参数量、下游任务**，并附完整文献出处。

> 🌐 **在线浏览**：[sjtu-wirelessai-lab.github.io/Communication-Foundation-Models](https://sjtu-wirelessai-lab.github.io/Communication-Foundation-Models/)（可搜索、可筛选、含技术路线对比矩阵）
> 📦 **结构化数据**：[data/models.json](https://cdn.jsdelivr.net/gh/SJTU-WirelessAI-Lab/Communication-Foundation-Models@main/data/models.json)（jsDelivr CDN，返回 `application/json`，可直接 fetch）
> ⚖️ **许可**：数据与文档 [CC BY 4.0](LICENSE)，站点代码 [MIT](LICENSE-CODE)——转载或再分发请保留署名

当前索引 **190** 篇文献、时间跨度 **2024-01 – 2026-11**，覆盖 **66** 家第一作者单位、**16** 个国家/地区。其中原生无线大模型 **103** 篇（N01–N103）、预训练大模型适配 **87** 篇（P01–P87）。另有 **51** 条由维护者的 Zotero 群组库补录，均已对照论文全文核校（卡片与矩阵标「补录·已核」）。

**规模分布**：在公开参数量可比的条目中（原生 54 条、适配 30 条），原生模型中位数 **41.0 M**、适配模型中位数 **202.2 M**，二者相差约 **4.9 倍**——前者以轻量专用模型为主，后者继承了语言/视觉基座的百 M 至 B 级规模。

![参数量累积分布](assets/fig-params-cdf.png)

**增长趋势**：原生类累计数量于 **2026-06** 反超适配类，此后持续领先，说明「以无线数据从头预训练」的路线在 2026 年成为主流。

![提出时间累计数量](assets/fig-cumulative.png)

---

## 目录

- [模型总览](#模型总览)
- [原生无线大模型](#原生无线大模型103)
- [预训练大模型适配](#预训练大模型适配87)
- [技术缩写](#技术缩写)
- [表注（统计口径）](#表注统计口径)
- [收录说明](#收录说明)
- [引用](#引用)
- [许可](#许可)

---

## 模型总览

| 类别 | 条目数 | 编号区间 | 时间跨度 | 代表路线 |
|---|---|---|---|---|
| 原生无线大模型 | 103 | N01–N103 | 2024-01 – 2026-11 | 以无线数据（CSI / IQ / 多径）从头预训练专用基座 |
| 预训练大模型适配 | 87 | P01–P87 | 2024-05 – 2026-10 | 复用语言 / 视觉 / 多模态基座，做轻量微调或提示适配 |
| **合计** | **190** | — | 2024-01 – 2026-11 | — |

### 分布

**原生模型 · 输入表征**（可多标签）

| 输入表征 | 条目数 | 占比 |
|---|---|---|
| CSI | 65 | 63% |
| 视觉/多模态 | 23 | 22% |
| IQ/频谱 | 13 | 13% |
| 其他 | 13 | 13% |
| CIR | 4 | 4% |
| 时序 | 1 | 1% |

**原生模型 · 注意力骨架**

| 骨架类型 | 条目数 | 占比 |
|---|---|---|
| 全局 Transformer 注意力 | 60 | 58% |
| 其他 | 17 | 17% |
| 稀疏 / MoE Transformer | 10 | 10% |
| 非注意力骨干（CNN / SSM） | 9 | 9% |
| 局部 / 轴向注意力 | 5 | 5% |
| 线性 / SSM（Mamba） | 2 | 2% |

在**已核**的 76 条原生模型中，**30** 条（39%）声明可处理异构 CSI（不同天线数、带宽或子载波数）；补录条目未计入该项统计。

**适配模型 · 预训练基座系列**

| 基座系列 | 条目数 | 占比 |
|---|---|---|
| GPT-2 系列 | 29 | 33% |
| — | 22 | 25% |
| LLaMA 系列 | 11 | 13% |
| 其他 | 6 | 7% |
| 闭源大模型 / 智能体 | 5 | 6% |
| Qwen 系列 | 3 | 3% |
| BERT / T5 系列 | 3 | 3% |
| 视觉 / 多模态骨干 | 2 | 2% |
| 自建 / 架构迁移 | 2 | 2% |
| OPT 系列 | 1 | 1% |
| Mamba 系列 | 1 | 1% |
| Gemma 系列 | 1 | 1% |
| DeepSeek 系列 | 1 | 1% |

**适配模型 · 模型类别**

| 类别 | 条目数 | 占比 |
|---|---|---|
| 语言模型 | 52 | 60% |
| 大模型智能体 | 12 | 14% |
| 多模态模型 | 12 | 14% |
| 架构迁移 | 5 | 6% |
| 视觉模型 | 3 | 3% |
| 视觉语言模型 | 2 | 2% |
| 综述 | 1 | 1% |

**第一作者单位（≥2 条）**

| 单位 | 条目数 |
|---|---|
| 未标注 | 50 |
| 北京大学 | 14 |
| 东南大学 | 14 |
| 清华大学 | 9 |
| 卡尔加里大学 | 8 |
| 北京邮电大学 | 7 |
| 鹏城实验室 | 4 |
| 西安电子科技大学 | 3 |
| 上海大学 | 3 |
| 亚利桑那州立大学 | 3 |
| 首尔大学 | 3 |
| 北京交通大学 | 3 |
| 浙江大学 | 3 |
| 帝国理工学院 | 3 |
| 上海交通大学 | 3 |
| 南方科技大学 | 2 |
| 南京航空航天大学 | 2 |
| 南京大学 | 2 |
| 高丽大学 | 2 |
| 华中科技大学 | 2 |
| 西安交通大学 | 2 |
| 渥太华大学 | 2 |
| 南洋理工大学 | 2 |
| 北卡罗来纳州立大学 | 2 |

---

## 原生无线大模型（103）

以无线数据（CSI / IQ / 多径等）为输入、在无线数据上预训练或从零训练的专用基座。按发表时间从旧到新排列，与编号顺序一致。

| 编号 | 模型 | 发表时间 | 第一作者单位 | 输入表征 | 异构CSI | 参数量(M) | 下游任务 |
|---|---|---|---|---|---|---|---|
| N01 | **SWiT** | 2024-01-08 | 维也纳工业大学 | 空频域CSI | ✓ | 1.86 | 无线定位、路径损耗预测 |
| N02 | **6G-Oriented CSI-Based Multi-Modal…** | 2024-06-09 | 未标注 | CSI、视觉+CSI | — | 42.6 | LoS/NLoS 识别、无线定位 |
| N03 | **TF-PT** | 2024-10-14 | 弗劳恩霍夫集成电路研究所 | 多基站CIR（时间×天线） | × | 15 | 5G室内定位 |
| N04 | **FM-Fi** | 2024-11-04 | 南方科技大学 | mmWave雷达点云＋图像 | — | 7.0 | 跨模态RF人体活动识别（零/少样本） |
| N05 | **MSM FoundationModel** | 2024-12-08 | 卡尔加里大学 | OTA IQ频谱图 | — | — | 频谱重建、NR-LTE信号分割 |
| N06 | **BERT4MIMO** | 2025-01-03 | 斯塔万格大学 | 空频域CSI | ✓ | 113.8 | CSI重建 |
| N07 | **WiFo** | 2025-03-19 | 未标注 | CSI | ✓ | 86.1 | 信道预测 |
| N08 | **SpectrumFM** | 2025-05-02 | 南京航空航天大学 | IQ频谱序列 | — | — | 调制分类、制式识别、频谱感知、异常检测 |
| N09 | **A Multi-Task Foundation Model for…** | 2025-05-14 | 未标注 | CSI（MISO-OFDM） | — | — | 波束选择、信道估计、LoS/NLoS 识别 |
| N10 | **LWLM** | 2025-05-15 | 未标注 | CSI（CFR） | — | 5.27 | ToA/AoA 估计、单站与多站定位 |
| N11 | **FoundationModel（通信系统）** | 2025-05-20 | 联发科研究院 | 时隙级通信特征 | — | 5 / 30 / 100 | 特征预测与插值：秩、预编码器、多普勒、时延谱 |
| N12 | **LWM** | 2025-05-26 | 亚利桑那州立大学 | 空频域CSI | × | 0.6 / 2.5 | 波束预测、LoS分类 |
| N13 | **CSI-CLIP** | 2025-05-26 | 上海大学 | 空频域CSI＋时延域CIR | × | 23.5 | 定位、波束管理、LoS/NLoS识别 |
| N14 | **ViT-enabled MSM** | 2025-06-08 | 卡尔加里大学 | OTA IQ频谱图 | — | 38–302编码器（45–328总量） | 频谱重建、WiFi人体活动识别、NR-LTE分割 |
| N15 | **WirelessGPT** | 2025-06-13 | 鹏城实验室 | 空时频域CSI | ✓ | 79.6 | 信道估计、信道预测、人体活动识别、环境重建 |
| N16 | **FoundationModel（多任务预测）** | 2025-07-08 | 东南大学 | 空时频域CSI | ✓ | — | 信道预测、角度预测、流量预测 |
| N17 | **FM-Fi 2.0** | 2025-07-28 | 南方科技大学 | mmWave点云＋图像 | — | 8.0 | 多人活动识别、目标分组／跟踪 |
| N18 | **MAEPD** | 2025-08-06 | 浙江工业大学 | DAS时空/时频图 | — | 85.803 | DAS步态、周界入侵、管道泄漏、鲸声识别 |
| N19 | **WavesFM** | 2025-08-20 | 卡尔加里大学 | 频谱图＋WiFi/5G CSI | ✓ | 38（编码器）／45（总量） | 人体感知、RF分类、5G定位、MIMO-OFDM信道估计 |
| N20 | **Foundation Model（MIMO预编码）** | 2025-09-01 | 蒙特利尔理工学院 | 空域CSI（多用户MIMO） | × | — | 大规模MIMO预编码用户级速率-功率权衡 |
| N21 | **BERT4beam** | 2025-09-14 | 北京交通大学 | 空域CSI（用户×天线信道矩阵） | ✓ | — | 能效、和速率、最大最小速率波束赋形 |
| N22 | **MobiGPT** | 2025-09-17 | 清华大学 | 小区流量/应用流量/RSRP时序 | — | 3–200（最佳约50） | 基站流量、应用使用、RSRP预测 |
| N23 | **掩码预训练定位模型** | 2025-11-01 | 中国移动陕西公司 | 空域CSI（天线×子载波） | × | — | 室内定位 |
| N24 | **WMLM** | 2025-11-17 | 北京邮电大学 | 图像/GPS/波束序列 | — | 约2400 | 多模态波束预测 |
| N25 | **WiCo-PG** | 2025-11-19 | 北京大学 | RGB→路损图 | — | 169.7（Base） | 跨频段/高度路损图生成 |
| N26 | **WTR** | 2025-11-21 | 根特大学 | IQ＋UWB CIR | — | — | 无线制式识别、UWB定位、LoS/NLoS识别 |
| N27 | **FM Wi-Fi Sensing** | 2025-11-24 | 新南威尔士大学 | 时频域异构WiFi CSI幅度 | ✓ | — | 人体活动识别、手势识别、用户识别 |
| N28 | **WirelessGPT** | 2025-12-04 | 鹏城实验室 | 空时频域CSI（CIR/CFR） | ✓ | 79.5 | 信道估计、信道预测、人体活动识别/身份识别、环境重建、目标跟踪 |
| N29 | **Prompt-Enabled LAM** | 2025-12-12 | 东南大学 | 角度-时延域CSI | × | 2.464–2.530 | CSI反馈／重建（场景分布提示） |
| N30 | **WMFM** | 2025-12-29 | 渥太华大学 | 空频域CSI＋RGB | × | 约28.2 | LoS/NLoS分类、三维定位 |
| N31 | **SoM** | 2026 | 未标注 | 视觉+CSI | — | — | 路径损耗预测、通感一体多模态生成 |
| N32 | **Explainable Cross-Modal Foundation…** | 2026 | 未标注 | 视觉+CSI | ✓ | 126 | ISAC 信道估计 |
| N33 | **Digital Twin-Based Channel Generat…** | 2026 | 未标注 | — | — | 44.19 | 信道外推与估计、无线定位、场景分类 |
| N34 | **WiFo-MUD** | 2026-01-02 | 北京大学 | 接收信号＋估计CSI（多用户） | ✓ | 1.29 / 3.92 / 5.83 | 异构多用户解调 |
| N35 | **CSI-MAE** | 2026-01-07 | 上海大学 | 空频域CSI | ✓ | 85.8 / 303.3 | 信道预测、CSI反馈、用户定位 |
| N36 | **WiFo-E** | 2026-01-14 | 北京大学 | 空频域CSI（异构FDD信道矩阵） | ✓ | 11.20 | 端到端FDD预编码 |
| N37 | **ICWLM** | 2026-01-19 | 浙江大学 | 空域CSI或空时域CSI | ✓ | 10.6 | 多用户预编码、信道预测 |
| N38 | **HeterCSI** | 2026-01-26 | 北京邮电大学 | 空时频域CSI | ✓ | 69.9 | 信道重建、信道预测 |
| N39 | **WirelessJEPA** | 2026-01-28 | 卡尔加里大学 | 多天线原始IQ | — | 约0.342（编码器） | 调制／AoA识别、RF指纹、GNSS干扰、WiFi协议、5G干扰识别 |
| N40 | **RF-MatID** | 2026-01-28 | 南洋理工大学 | VNA时/频域RF测量 | — | — | RF材料识别（16细类/5超类） |
| N41 | **MMFM4WCS** | 2026-02-03 | 普林斯顿大学 | 空域CSI＋场景几何＋接收机位置 | × | — | 定位、MU-MIMO预编码／波束、SU-MIMO收发波束 |
| N42 | **AM-FM** | 2026-02-04 | ADT Research | 时频域WiFi CSI幅度 | ✓ | 2 / 5 / 12 | 存在、活动、位置等9项环境感知任务 |
| N43 | **IQFM** | 2026-02-06 | 卡尔加里大学 | 多天线原始IQ | — | 0.342 | 调制／AoA识别、RF指纹、波束预测 |
| N44 | **Tiny-WiFo** | 2026-02-12 | 北京大学 | 空时频域CSI | ✓ | 5.5 | 时域/频域信道预测 |
| N45 | **RF-GPT** | 2026-02-16 | 未标注 | 频谱图（IQ 转时频图） | — | 7000 | 调制识别、频谱与干扰识别、波形生成 |
| N46 | **WWM** | 2026-03-26 | 中国移动研究院 | 空时频域CSI＋点云＋轨迹 | ✓ | — | CSI时域预测、反馈、频域预测、波束预测、定位 |
| N47 | **MCM** | 2026-03-27 | 西安交通大学 | 部分缺失的CSI | — | 5–1000 | CSI反馈、预测、估计 |
| N48 | **WiMamba** | 2026-03-27 | 本-古里安大学 | 空频域CSI | ✓ | 2.5 | LoS/NLoS识别、波束预测、信道插值、定位 |
| N49 | **JEPA-MSAC** | 2026-03-31 | 大湾区大学 | 图像/雷达/LiDAR/ GPS/波束 | — | — | 定位跟踪、波束预测、RSSI预测 |
| N50 | **GFM** | 2026-04-08 | 东南大学 | 无线干扰图 | — | 6.3–50.3 | 多目标功率控制/无线资源分配 |
| N51 | **WiFo-CF** | 2026-04-10 | 北京大学 | 空频域CSI（异构用户/天线/子载波） | ✓ | 0.10–3.89激活/ 1.73–14.18总量 | CSI反馈 |
| N52 | **FARM** | 2026-04-19 | 未标注 | — | — | 63.93 | 空中无线电地图估计 |
| N53 | **WiFo-MiSAC** | 2026-04-20 | 未标注 | 视觉+CSI | ✓ | 27.72 | 信道估计、信道预测、波束预测、距离与 AoA 估计 |
| N54 | **3D-RoPE** | 2026-05-01 | 北京邮电大学 | 空时频域CSI | ✓ | 71.3 | CSI重建、信道预测 |
| N55 | **Foundation Model（规模研究）** | 2026-05-08 | 台湾大学 | 空频域CSI矩阵 | × | 0.104–150 | 信道重建／估计、导频辅助测试时训练 |
| N56 | **SiFo** | 2026-05-15 | 未标注 | CSI | — | — | 站点特定 CSI 反馈 |
| N57 | **PilotWiMAE** | 2026-05-19 | 未标注 | CSI | — | 1.59 | 信道估计 |
| N58 | **CSI-4CAST** | 2026-05-19 | 佐治亚理工学院 | 空时频域CSI | ✓ | 21.914（TDD）/ 38.636（FDD） | TDD/FDD信道预测鲁棒性与泛化评测 |
| N59 | **LWM-CDE** | 2026-05-22 | 未标注 | — | — | — | 信道表征与数据集迁移性评估 |
| N60 | **ComHymba** | 2026-05-22 | 北京交通大学 | 空时频域CSI | ✓ | 100–800 | 预测、估计、UL-DL推断、定位、路损、LoS、场景、波束管理 |
| N61 | **Multimodal-WFMs** | 2026-05-24 | 卡尔加里大学 | 频谱图/CSI＋原始IQ | — | 6.32（编码器）／7.11（含解码器） | RF指纹、干扰检测／分类、人体感知、信号分类、5G定位 |
| N62 | **LWM-Spectro** | 2026-05-24 | 亚利桑那州立大学 | 基带IQ频谱图 | — | — | 调制分类、SNR／多普勒联合分类 |
| N63 | **FM-RME** | 2026-05-24 | 佐治亚州立大学 | 时空频无线电地图 | — | — | 空间／时间／频谱无线电地图估计、零样本迁移 |
| N64 | **LWM-Temporal** | 2026-05-24 | 亚利桑那州立大学 | 角度-时延-时间域CSI | × | — | 信道预测 |
| N65 | **SpikeWFM** | 2026-05-28 | 鹏城实验室 | 空时频域CSI | × | 3.5 / 20 / 80 | 鲁棒信道预测 |
| N66 | **PFM** | 2026-06-01 | 东南大学 | 空时频域CSI | ✓ | 24.0（估计器）；原PFM约200 | 预测式信道估计/信道预测 |
| N67 | **RA-LWLM** | 2026-06-01 | 查尔姆斯理工大学 | 空频域CSI（并用角度-时延指纹） | ✓ | — | 检索增强的上下文定位 |
| N68 | **LatentWave** | 2026-06-04 | 卡尔加里大学 | 频谱图／空频域CSI | ✓ | 6.4（编码器） | RF分类、5G定位、波束预测、LoS/NLoS识别 |
| N69 | **HS-PINNnet** | 2026-06-20 | 东南大学 | 空频域CSI→角度-时延域CSI | × | — | CSI反馈／重建、多径参数估计 |
| N70 | **CSI-CLIP++** | 2026-06-24 | 西交利物浦大学 | 空频域CSI＋时延域CIR | × | 23.5 / 86.6 / 304.3 | LoS/NLoS识别、波束预测、定位 |
| N71 | **WiCo-MG** | 2026-07-03 | 北京大学 | RGB→多径参数图 | — | 13.15–887.52 | 功率、时延、AoD/ AoA等多径参数生成 |
| N72 | **Foundation Models（早退机制）** | 2026-07-06 | 卡尔加里大学 | 多天线原始IQ | — | — | 调制／干扰分类、RF指纹、AoA估计、波束预测 |
| N73 | **MUSE-FM** | 2026-07-08 | 清华大学 | 空域CSI/时频域CSI | ✓ | 134.4 | 信道估计、MIMO检测、译码、多用户预编码、定位 |
| N74 | **FM-Receiver** | 2026-07-14 | 清华大学 | PUSCH资源网格＋LLR | — | 2.84–86.66（基座38.98） | 信道估计、均衡、解映射、信道译码 |
| N75 | **M3F-UAV** | 2026-07-15 | 上海交通大学 | 空频域CSI＋RGB/深度/ LiDAR/位姿 | × | 99.138 | 无人机定位、波束预测、CSI预测 |
| N76 | **WFM** | 2026-07-18 | 帝国理工学院 | 空频域CSI（用户-天线-子载波） | ✓ | 19.08–41.37 | 信道估计、波束赋形、用户调度、波束选择 |
| N77 | **LMM-EMM** | 2026-07-20 | 首尔大学 | 图像/轨迹/地图/CKM | — | 约7000 | 环境感知移动性管理：切换、轨迹／容量图预测 |
| N78 | **JEPA-CFM** | 2026-07-22 | 上海大学 | 空域CSI（FAS端口×BS天线） | × | — | 空间信道外推、无线定位 |
| N79 | **FM（跨频段CSI重建）** | 2026-07-24 | 上海交通大学 | 空频域CSI（角度-时延功率谱） | ✓ | 40.7 | 跨频段CSI重建 |
| N80 | **WiFo-M²** | 2026-07-29 | 北京大学 | 空时频域CSI（对齐目标）＋RGB/LiDAR | ✓ | 0.07（LiDAR）/ 9.62（图像） | 波束预测、信道估计／插值／预测、定位 |
| N81 | **Point2Radio** | 2026-08-03 | 未标注 | 视觉+CSI | — | 29.8 | 跨场景无线电场预测、环境重建 |
| N82 | **MultiPathFormer** | 2026-08-05 | 未标注 | 多径参数（路径增益、时延、角度） | — | 35.5 | 信道估计、波束预测、无线定位、LoS 识别 |
| N83 | **WiFo-INR** | 2026-08-08 | 未标注 | CSI、视觉+CSI | — | — | 信道估计、信道预测、CSI 反馈 |
| N84 | **A JEPA-Based Field-Layer World Mod…** | 2026-08-10 | 未标注 | CSI | — | — | 信道预测、信道估计、跨频重建 |
| N85 | **WiFo-2** | 2026-08-17 | 北京大学 | 空时频域CSI | ✓ | 8.3–100.86（最大模型激活50.86） | 12项CSI任务：估计、预测、反馈、定位、波束、检测等 |
| N86 | **Channel2World** | 2026-08-18 | 未标注 | CSI、IQ/频谱 | — | 9.2 | 无线定位、环境级表征 |
| N87 | **LASCO** | 2026-08-31 | 东南大学 | 空频域CSI | × | — | 面向新环境的CSI反馈/重建 |
| N88 | **WMFM-OOD** | 2026-09-01 | 渥太华大学 | 空频域CSI＋RGB | × | 约28.2（23.5＋4.7） | WMFM的分布外检测 |
| N89 | **A Graph Foundation Model for Large…** | 2026-09-06 | 未标注 | 接收信号与信道矩阵 | ✓ | 2.19 | 大规模 MIMO 检测 |
| N90 | **TokenCom** | 2026-09-23 | 湖南师范大学 | 视觉-语言Token | — | 约2000（TaiChi） | VQA、文本分类、图像／视频重建、Token通信 |
| N91 | **WM4ISAC** | 2026-10-06 | 未标注 | 波束与信道观测序列 | — | — | ISAC 波束与阻塞预测 |
| N92 | **CMLP** | 2026-10-06 | 浙江大学全省多模态通信网络与智能信息处理重点实验室 | 空时频域CSI | × | 0.313–0.513 | 统一信道演绎：估计、插值、预测、反馈 |
| N93 | **FPM** | 2026-10-07 | 东南大学 | CKM图 | — | — | 多配置CKM构建/补全 |
| N94 | **LWM-TF** | 2026-10-14 | 未标注 | — | — | 9.58 | 信道估计、调制识别 |
| N95 | **LWMa** | 2026-10-16 | 未标注 | 角度-时延域 CSI | — | 1.1 | 信道反馈、信道插值、LoS/NLoS 识别、无线定位 |
| N96 | **AWM** | 2026-10-16 | 未标注 | CSI | ✓ | 6.38 | 信道获取（频带内插值、跨带预测）、无线定位 |
| N97 | **ReQuestNet** | 2026-10-19 | 高通 AI 研究 | 时频域资源网格CSI | ✓ | 约1.2＋0.6×细化模块数 | 5G NR信道估计 |
| N98 | **WiPo** | 2026-11-01 | 未标注 | CSI、视觉+CSI | ✓ | — | 协作感知、语义特征传输 |
| N99 | **AirFM-DDA** | 2026-11-09 | 上海交通大学 | 时延-多普勒-角度域CSI | ✓ | 62.6–140.5 | 信道估计、信道预测、波束预测、LoS分类 |
| N100 | **ConsisFormer** | 2026-11-11 | 鹏城实验室 | 空时频域CSI | × | 9.6 | 信道预测、波束预测、定位、LoS分类 |
| N101 | **AWF** | 2026-11-12 | 南洋理工大学 | 信道增益/噪声/约束集合 | — | — | 对抗注水功率/资源分配 |
| N102 | **WiFo-R** | 2026-11-14 | 未标注 | CSI | ✓ | 26.4 | 信道估计、信道预测、CSI 反馈、LoS/NLoS 识别 |
| N103 | **WiFo-D** | 2026-11-19 | 未标注 | CSI | ✓ | 16.0 | CSI 反馈、信道预测、波束管理、无线定位 |

> 注：6G-Oriented CSI-Based Multi-Modal…（N02）的参数量为ViT 主干 42.6 M；下游 MLP 适配头约 0.5 M。
> 注：WiFo（N07）的参数量为WiFo-Large 86.1 M；同系列 Tiny 0.3 / Little 1.4 / Small 5.5 / Base 21.6 M。
> 注：LWLM（N10）的参数量为LWLM 编码器 5.27 M；定位解码器 0.07 M。
> 注：WirelessGPT（N28）的参数量为骨干 79.5 M ＋ 下游适配 2.1 M（表 III）；正文概述称 80 M。
> 注：Explainable Cross-Modal Foundation…（N32）的参数量为17 M 可训练 ＋ 109 M 冻结（仅微调最后两层 Transformer）。
> 注：Digital Twin-Based Channel Generat…（N33）的参数量为基础模型 44.19 M，另有多时融合模块 10.25 M；规模档 14.78–52.60 M。
> 注：RF-GPT（N45）的参数量为RF-GPT-7B（Qwen2.5-VL 微调），另有 3B 版本。
> 注：FARM（N52）的参数量为FARM-base 63.93 M（表 6）；另设 FARM-large。
> 注：WiFo-MiSAC（N53）的参数量为总参数 27.72 M，按模态激活 13.05–17.23 M（表 XI）。
> 注：PilotWiMAE（N57）的参数量为编码器 1,594,658 参数（表 III/IV）。
> 注：MultiPathFormer（N82）的参数量为含环境 RAG 的完整模型 35.5 M；不加 RAG 为 35.26 M。
> 注：Channel2World（N86）的参数量为环境编码器约 9.2 M；下游微调模型约 1.8 M。
> 注：A Graph Foundation Model for Large…（N89）的参数量为GFM 2.19 M；不含 MPNN 2.03 M、不含图 Transformer 0.11 M。
> 注：LWM-TF（N94）的参数量为编码器 8.46 M ＋ 解码器 1.12 M。
> 注：LWMa（N95）的参数量为分布式部署：UE 侧 0.77 M ＋ BS 侧 0.33 M（表 VI，随任务略变）。
> 注：AWM（N96）的参数量为默认配置 6.38 M；对比的 15 个 ResMLP 基线合计 32.1 M。
> 注：WiPo（N98）的参数量为统一基座；新任务适配仅需新增约 1–2 M 参数。
> 注：WiFo-R（N102）的参数量为共享循环结构 26.40 M；非循环堆叠为 87.85 M（表 V）。
> 注：WiFo-D（N103）的参数量为Large 变体 15.999 M；五档变体 0.263–15.999 M。
---

## 预训练大模型适配（87）

复用语言 / 视觉 / 视觉语言 / 多模态基座或智能体，通过提示、LoRA、部分解冻、架构迁移等方式适配无线任务。按发表时间从旧到新排列，与编号顺序一致。

| 编号 | 模型 | 发表时间 | 第一作者单位 | 类别 | 预训练基座 | 参数量(M) | 下游任务 |
|---|---|---|---|---|---|---|---|
| P01 | **Mixture of Experts for Intelligent** | 2024-05-01 | 未标注 | 语言模型 | — | — | 网络自治与资源分配（MoE 专家编排） |
| P02 | **WirelessLLM** | 2024-06-01 | 未标注 | 多模态模型 | — | — | 无线知识对齐与任务编排（频谱、资源分配等） |
| P03 | **LLM4CP** | 2024-06-25 | 北京大学 | 语言模型 | GPT-2 Small，前6层 | 总约82.9；训练约1.8 | UL→DL CSI映射、TDD/FDD信道预测 |
| P04 | **LLM-Empowered Resource Allocation…** | 2024-08-06 | 未标注 | 语言模型 | — | — | 资源分配 |
| P05 | **LLM Agents as 6G Orchestrator** | 2024-09-21 | 未标注 | 大模型智能体 | — | 基座70000 | 物理层任务编排（CSI 反馈、信道估计等） |
| P06 | **Foundation Model-Aided Channel-Ada…** | 2025 | 未标注 | 语言模型 | — | — | 视频语义通信（信道自适应） |
| P07 | **Physics-Guided Language Model via…** | 2025 | 未标注 | 多模态模型 | — | 67.77 | 路径损耗预测 |
| P08 | **LLM-Empowered Near-Field Communica…** | 2025 | 未标注 | 语言模型 | GPT-2 系列 | — | 近场多用户预编码 |
| P09 | **Large Model at Edge** | 2025 | 未标注 | 语言模型 | — | — | 生成式任务卸载与资源分配 |
| P10 | **RadioLLM** | 2025-01-28 | 西安电子科技大学 | 语言模型 | GPT-2；对比BERT、LLaMA3 | — | 认知无线电调制识别、多任务信号处理 |
| P11 | **BP-LLM** | 2025-02-19 | 东南大学 | 语言模型 | GPT-2，冻结骨干＋Prompt-as-prefix | — | 波束预测、跨BS配置泛化 |
| P12 | **CSI-GPT** | 2025-03-01 | 未标注 | 语言模型 | — | 32.6 | 下行 CSI 获取（信道估计与反馈） |
| P13 | **2DLAM** | 2025-03-04 | 北京邮电大学 | 视觉模型 | ImageGPT-large；2/4/6/8层消融 | 总59.27–229.24；6层172.56；训练1.82 | 联合时延-多普勒估计 |
| P14 | **Large Language Model Based Multi-O…** | 2025-04-01 | 未标注 | 语言模型 | — | — | ISAC 多目标优化（UAV 轨迹与功率） |
| P15 | **LLM-OptiRA** | 2025-05-04 | 未标注 | 语言模型 | — | — | 非凸资源分配优化（代码生成） |
| P16 | **LLM4Equalization** | 2025-05-06 | 南京大学 | 架构迁移 | GPT-2式decoder Transformer（序列模型） | — | 分布式MIMO均衡、上下文学习 |
| P17 | **Towards Agentic AI Networking in 6** | 2025-05-11 | 未标注 | 大模型智能体 | — | — | 网络自治与多智能体协同 |
| P18 | **Multi-Modal Large Models Based Bea** | 2025-06-06 | 未标注 | 多模态模型 | DeepSeek 系列 | 1000 | 毫米波波束预测 |
| P19 | **LLM-CF** | 2025-06-08 | 首尔大学 | 语言模型 | LLM | — | 利用时间与双向相关性的CSI反馈 |
| P20 | **DeepForm** | 2025-06-10 | 香港中文大学（深圳） | 语言模型 | Qwen2.5-7B-Instruct | 基座7000 | 通信系统数学建模与公式推理 |
| P21 | **M2BeamLLM** | 2025-06-17 | 高丽大学 | 语言模型 | 蒸馏GPT-2（对比BERT）；多传感器编码前端 | 可训练62.3–147.3（随解冻层数变化） | RGB／雷达／LiDAR／GPS辅助波束预测 |
| P22 | **Large AI model for delay-Doppler d…** | 2025-07-01 | 未标注 | 语言模型 | — | — | OTFS 时延-多普勒域信道预测 |
| P23 | **LLM4WM** | 2025-07-03 | 北京大学 | 语言模型 | GPT-2 Small，前6层；MoE-LoRA | 总88.71；训练1.13 | 无线多任务：信道处理、波束相关任务 |
| P24 | **LVM4CSI** | 2025-07-07 | 香港科技大学 | 视觉模型 | DINO-X；ConvNeXt Tiny/Base/XLarge等 | 任务头：HAR 5,383–28,679，定位33,634；总量取决于骨干 | 信道估计、HAR、用户定位 |
| P25 | **AI2MMUM** | 2025-08-01 | 未标注 | 多模态模型 | — | 基座7000 | 预编码、波束管理、无线定位、通感一体 |
| P26 | **ASLLM** | 2025-08-01 | 中科院微小卫星创新研究院 | 语言模型 | GPT-2；自适应稀疏注意力适配 | 总85.67；训练2.58 | 卫星信道预测 |
| P27 | **LLM4TS** | 2025-08-03 | 清华大学 | 语言模型 | GPT-2 Small，前6层 | — | 海上雷达目标检测 |
| P28 | **SA-LLM4CP** | 2025-08-19 | 广东工业大学 | 语言模型 | GPT-2 | — | 感知辅助信道预测 |
| P29 | **LLM+FAS** | 2025-08-20 | 哈尔滨工业大学 | 综述 | GPT／LLaMA等多模型综述 | 不适用 | 流体天线系统中的LLM应用综述 |
| P30 | **LLM-Rx** | 2025-09-01 | 北京交通大学 | 语言模型 | 基于LLM的接收机 | — | 无导频OTFS收发、隐式信道检测 |
| P31 | **LLM联合用户关联与波束赋形** | 2025-09-05 | 瑞典皇家理工学院 | 大模型智能体 | OpenAI o1；对比GPT-4-Turbo、Claude3.5、Gemini2.0 | 闭源，未公开 | 联合用户关联与波束赋形 |
| P32 | **SCA-LLM** | 2025-09-09 | 卢森堡大学 | 语言模型 | GPT-2 Small，前6层 | — | 频谱注意力辅助MIMO-OFDM信道预测 |
| P33 | **RadarLLM（RadarPLM）** | 2025-09-15 | 清华大学 | 语言模型 | GPT-2，4层 | 总69.39；训练2.46 | 偏好感知的海上雷达目标检测 |
| P34 | **SignalLLM** | 2025-09-21 | 清华大学 | 大模型智能体 | GPT-4o；GPT-2用于信源编码 | GPT-4o未公开 | 调制识别、雷达检测、HAR、信源压缩 |
| P35 | **ChannelGPT** | 2025-09-25 | 北京邮电大学 | 多模态模型 | ChannelGPT（框架涉及GPT、LLaMA、MoE） | — | 信道生成与预测、环境智能 |
| P36 | **CPLLM&BFLLM** | 2025-10-12 | 伦敦玛丽女王大学 | 语言模型 | OPT-350M；对比OPT-125M/1.3B | 基座350；LoRA r=8时总339.789、训练2.52% | 卫星信道预测、预测波束赋形 |
| P37 | **Port-LLM** | 2025-10-14 | 华中科技大学 | 语言模型 | GPT-2 Small，前6层；LoRA与提示 | — | 流体天线端口预测（期刊版） |
| P38 | **BeamLLM** | 2025-10-19 | 高丽大学 | 语言模型 | GPT-2；YOLOv4视觉前端 | 总178.304；训练53.864 | 视觉辅助毫米波波束预测 |
| P39 | **LLM4XCE** | 2025-10-23 | 南京航空航天大学 | 语言模型 | GPT-2 Small；微调顶层2块 | 总126；训练17、冻结109 | XL-MIMO信道估计 |
| P40 | **Multi-task LLM** | 2025-10-27 | 清华大学 | 语言模型 | LLaMA2-7B；对比GPT-2 | 基座7000；可训练约23.971 | 信号检测、预编码、信道预测 |
| P41 | **GPT2+FAS** | 2025-10-28 | 西安电子科技大学 | 语言模型 | GPT-2 Small，前6层，LoRA r=4 | — | 端口选择、波束赋形 |
| P42 | **CP-GPT** | 2025-11-01 | 清华大学 | 架构迁移 | CP-GPT，24层Transformer，以无线数据预训练 | 总343 | 跨时间／频率／天线信道预测 |
| P43 | **FM4Com** | 2025-11-07 | 浙江大学 | 语言模型 | GPT-2 Medium | 基座355 | 场景自适应通信策略优化 |
| P44 | **LLM-PASS** | 2025-11-12 | 华中科技大学 | 语言模型 | GPT-2，12层、768维；YOLOv11视觉前端 | — | 夹持天线波束训练 |
| P45 | **LMM-PS** | 2025-11-17 | 首尔大学 | 多模态模型 | 可采用ViT/BERT等；实验采用5层注意力网络 | 隐藏维度64，5个注意力块 | 信道预测、预先调度 |
| P46 | **LLM4feedback** | 2025-12-08 | 东南大学 | 语言模型 | GPT-2 | — | Massive MIMO CSI反馈 |
| P47 | **IoX** | 2025-12-08 | 香港大学 | 大模型智能体 | DeepSeek-Reasoner、o4-mini、GPT-4、Qwen等 | 各基座不同；闭源模型未公开 | 无线环境识别、专家工具编排 |
| P48 | **MLLM** | 2025-12-08 | 弗吉尼亚理工大学 | 视觉语言模型 | Llama-3.2-11B-Vision | 基座11000；训练BEV连接器 | V2I协同空间感知、链路质量预测 |
| P49 | **AutoMAS** | 2025-12-08 | 清华大学 | 大模型智能体 | Qwen2.5-VL-72B-Instruct | 基座72000 | 信道估计算法自动选择 |
| P50 | **LLM-RIMSA** | 2025-12-11 | 西安交通大学 | 语言模型 | GPT-2，6层 | 总84.78；训练1.73 | 超表面天线相位、信道估计、预编码联合控制 |
| P51 | **FAS-LLM** | 2025-12-22 | 帝国理工学院 | 语言模型 | LLaMA-3-1B | 基座1000；LoRA微调 | 延迟-多普勒域卫星信道预测 |
| P52 | **CSI-ALM** | 2025-12-23 | 浙江大学 | 语言模型 | GPT-2 Small，前6层；轻量蒸馏学生 | 学生模型0.34 | 语义对齐信道预测与知识蒸馏 |
| P53 | **LLM4AMC** | 2025-12-25 | 北京大学 | 语言模型 | Qwen2.5-0.5B，6层 | 总226.116；训练0.513 | SINR预测、自适应调制编码 |
| P54 | **MaLAM4Com** | 2026 | 未标注 | 大模型智能体 | — | — | 多智能体协同的下行任务（波束管理、信道预测） |
| P55 | **Aerial Agentic AI** | 2026 | 未标注 | 大模型智能体 | — | 基座7000 | 低空网络智能体编排 |
| P56 | **FTAlign-LLM** | 2026-01-15 | 中国科学技术大学 | 语言模型 | GPT-2 | — | 频率-时间对齐信道预测 |
| P57 | **LLM4FB** | 2026-01-20 | 北京邮电大学 | 语言模型 | GPT-2，截取6层 | 总85.23；训练0.97（CR=8） | 单侧CSI反馈与预测、轻量UE |
| P58 | **LLM4SAGSIN** | 2026-02-16 | 帝国理工学院 | 多模态模型 | LLaMA-3（1B） | 基座1000；信道适配训练<2 | 路径／信道预测、水下语义重建 |
| P59 | **LLM-GWO** | 2026-02-17 | 暨南大学 | 大模型智能体 | GPT-4.0 | 闭源，未公开 | 灰狼优化；通信感知多目标优化 |
| P60 | **PC-LLM** | 2026-02-28 | 东南大学 | 语言模型 | BERT-Large，保留前12层 | 原基座340（截取前12层） | 无线功率控制 |
| P61 | **LLM（感知辅助通信）** | 2026-03-02 | 大连理工大学 | 多模态模型 | LLM | — | 感知辅助通信多任务 |
| P62 | **Multi-Modal Intelligent Channel Mo** | 2026-03-11 | 未标注 | 多模态模型 | — | — | 多模态信道建模（多径参数生成） |
| P63 | **Structure-Aware Multimodal LLM Fra…** | 2026-03-17 | 未标注 | 多模态模型 | — | — | 近场波束预测 |
| P64 | **BeamAgent** | 2026-03-19 | 未标注 | 大模型智能体 | — | — | 站点选择与预编码联合优化 |
| P65 | **MERLIN** | 2026-03-24 | 未标注 | 多模态模型 | — | 基座4000 | 电磁信号多任务理解（调制识别、参数估计、干扰识别） |
| P66 | **RadioSim Agent** | 2026-04-01 | 巴基斯坦国立科技大学 | 大模型智能体 | GPT-4o-mini | 闭源，未公开 | 交互式仿真、路径损耗地图分析 |
| P67 | **Multimodal Large Language Model En…** | 2026-04-10 | 未标注 | 多模态模型 | — | 基座7000 | HAP 下行波束赋形（姿态预测辅助） |
| P68 | **LLM-enabled Antenna Partitioning a…** | 2026-04-11 | 未标注 | 语言模型 | — | — | 天线分区与波束赋形联合优化 |
| P69 | **Graph-Enhanced LLM for SWAN-ISAC** | 2026-04-11 | 未标注 | 语言模型 | — | — | SWAN-ISAC 天线部署与波束优化 |
| P70 | **CNN-GPT2** | 2026-04-16 | 东南大学 | 架构迁移 | CNN-GPT2；无线掩码预训练 | — | 近场波束预测 |
| P71 | **MambaCSP** | 2026-04-23 | 慕尼黑工业大学 | 语言模型 | Mamba2-130M（状态空间语言模型） | 基座130 | TDD/FDD信道预测 |
| P72 | **CRS-LLM** | 2026-04-30 | 东南大学 | 语言模型 | GPT-2，前6层 | — | 协作波束预测、切换门控融合 |
| P73 | **LSMs** | 2026-05-11 | 内布拉斯加大学林肯分校 | 架构迁移 | 沿用Gemma-2B、GPT-2、LLaMA-7B、Mistral-7B、Phi-1等架构，以RF数据预训练 | 170.47–402.97（各架构HD与regular两种模型合计） | 频谱活动预测 |
| P74 | **LLM4PG** | 2026-05-15 | 北京大学 | 语言模型 | GPT-2，前6层 | 总136.41；训练83.64 | 跨场景／频段／高度路径损耗图生成 |
| P75 | **MMSense** | 2026-05-24 | 北卡罗来纳州立大学 | 视觉语言模型 | LLaMA架构视觉语言骨干 | — | 人体活动识别、姿态估计、遮挡预测 |
| P76 | **LLM-Viterbi** | 2026-06-01 | 悉尼大学 | 语言模型 | ByT5-small，字节级encoder-decoder | 基座约300 | 语言辅助Viterbi译码 |
| P77 | **SecureISAC-LLM** | 2026-07-29 | 火箭军工程大学 | 语言模型 | LLM | — | 用户关联、安全波束赋形 |
| P78 | **LLM4SG** | 2026-07-30 | 北京大学 | 语言模型 | GPT-2；任务引导LoRA | — | 跨场景／频段散射体生成 |
| P79 | **LLM（CSI预测）** | 2026-09-01 | 东威斯特法伦-利珀应用科学大学 | 语言模型 | LLM时序预测器 | — | 结合多普勒特征的CSI预测 |
| P80 | **LVM4CF** | 2026-09-08 | 东南大学 | 视觉模型 | 基于LLaMA的视觉骨干 | — | 离线码本优化与CSI反馈 |
| P81 | **CoFi-CLM** | 2026-09-14 | 南京大学 | 架构迁移 | CoFi-CLM（自建信道语言模型，以无线数据预训练） | 总5.678 / 31.448 | 有限比特CSI反馈与重建 |
| P82 | **LPC-FT** | 2026-09-23 | 北京大学 | 语言模型 | LLaMA 3.2 | — | LoS/NLoS分类，多径功率／时延生成 |
| P83 | **LLMBP-Lite** | 2026-09-28 | 阿尔托大学 | 语言模型 | GPT-2，压缩至4层 | 总71.2 | 视觉辅助车联网波束预测 |
| P84 | **ChannelLM** | 2026-10-01 | 北京邮电大学 | 语言模型 | GPT-2；输入环境视觉特征 | — | 环境泛化路径损耗图与CSI预测 |
| P85 | **PLM-CSI** | 2026-10-02 | 东南大学 | 语言模型 | GPT-2、BERT、DistilGPT2、GPT-Neo；MoA融合 | GPT-2/BERT/GPT-Neo各84；DistilGPT2 42（骨干） | CSI反馈、多模型协作 |
| P86 | **UniSF-LLM** | 2026-10-16 | 西安电子科技大学 | 语言模型 | LLM，配合统一空频适配器 | — | 空间-频率联合适配的信道预测 |
| P87 | **LLM-AUG** | 2026-10-27 | 北卡罗来纳州立大学 | 大模型智能体 | Gemma3-27B，提示生成增强代码 | 基座27000 | 调制与干扰分类数据增强 |

---

## 技术缩写

| 缩写 | 英文全称与中文释义 |
|---|---|
| 3GPP ／ TR | 3rd Generation Partnership Project ／ Technical Report（第三代合作伙伴计划／技术报告） |
| AoA ／ AoD | Angle of Arrival ／ Angle of Departure（到达角／出发角） |
| BS | Base Station（基站） |
| CDL | Clustered Delay Line（簇延迟线信道模型） |
| CIR | Channel Impulse Response（信道冲激响应） |
| CKM | Channel Knowledge Map（信道知识地图） |
| CSI | Channel State Information（信道状态信息） |
| DMRS | Demodulation Reference Signal（解调参考信号） |
| FAS | Fluid Antenna System（流体天线系统） |
| FDD ／ TDD | Frequency ／ Time Division Duplexing（频分／时分双工） |
| GNSS ／ GPS | Global Navigation Satellite System ／ Global Positioning System（全球卫星导航系统／全球定位系统） |
| IQ | In-phase and Quadrature（同相与正交分量） |
| LLR | Log-Likelihood Ratio（对数似然比） |
| LoS ／ NLoS | Line-of-Sight ／ Non-Line-of-Sight（视距／非视距） |
| MCS | Modulation and Coding Scheme（调制与编码方案） |
| MIMO | Multiple-Input Multiple-Output（多输入多输出） |
| mmWave | Millimeter Wave（毫米波） |
| MU-MIMO ／ SU-MIMO | Multi-User ／ Single-User MIMO（多用户／单用户 MIMO） |
| NR ／ LTE | New Radio ／ Long-Term Evolution（新空口／长期演进） |
| NTN | Non-Terrestrial Network（非地面网络） |
| OFDM | Orthogonal Frequency Division Multiplexing（正交频分复用） |
| OTA | Over-the-Air（空口实测） |
| PRG | Precoding Resource Block Group（预编码资源块组） |
| PUSCH | Physical Uplink Shared Channel（物理上行共享信道） |
| RF | Radio Frequency（射频） |
| RSRP ／ RSSI | Reference Signal Received Power ／ Received Signal Strength Indicator （参考信号接收功率／接收信号强度指示） |
| RT | Ray Tracing（射线追踪） |
| SNR | Signal-to-Noise Ratio（信噪比） |
| UL ／ DL | Uplink ／ Downlink（上行／下行） |
| UMi | Urban Microcell（城市微蜂窝） |
| UWB | Ultra-Wideband（超宽带） |
| V2I ／ U2G | Vehicle-to-Infrastructure ／ UAV-to-Ground（车到基础设施／无人机到地面） |
| Wi-Fi | IEEE 802.11 无线局域网技术 |
| MIMO-OFDM | MIMO 与 OFDM 的组合体制 |
| CNN | Convolutional Neural Network（卷积神经网络） |
| CVX | 凸优化建模与求解工具（本表中用于生成优化标签） |
| FFN | Feed-Forward Network（前馈网络） |
| GNN | Graph Neural Network（图神经网络） |
| GPT | Generative Pre-trained Transformer（生成式预训练 Transformer） |
| JEPA | Joint-Embedding Predictive Architecture（联合嵌入预测架构） |
| LAM ／ SAM | Large ／ Small Artificial Intelligence Model（大／小型人工智能模型） |
| MAE | Masked Autoencoder（掩码自编码器） |
| MHA | Multi-Head Attention（多头注意力） |
| MoE | Mixture of Experts（专家混合模型） |
| OOD | Out-of-Distribution（分布外） |
| PE | Positional Encoding（位置编码） |
| RoPE | Rotary Position Embedding（旋转位置编码） |
| S-R MoE | Shared-Routed Mixture of Experts（共享-路由专家混合） |
| SSM | State Space Model（状态空间模型） |
| SSTA | Sparse Spatio-Temporal Attention（稀疏时空注意力） |
| STS | Spatial-Temporal-Spectral（空间-时间-频谱） |
| U-Net | U 形编码器-解码器网络 |
| ViT | Vision Transformer（视觉 Transformer） |
| VQA | Visual Question Answering（视觉问答） |
| DAS | Distributed Acoustic Sensing（分布式声学传感） |
| HAR | Human Activity Recognition（人体活动识别） |
| LiDAR | Light Detection and Ranging（激光雷达） |
| RGB | Red-Green-Blue（三通道彩色图像） |
| VNA | Vector Network Analyzer（矢量网络分析仪） |
| K ／ M ／ B | Thousand ／ Million ／ Billion（千／百万／十亿） |
| GB ／ TB | Gigabyte ／ Terabyte（吉字节／太字节） |
| ISAC | Integrated Sensing and Communication（通信感知一体化） |
| LLM | Large Language Model（大语言模型） |
| LoRA | Low-Rank Adaptation（低秩适配） |
| OTFS | Orthogonal Time Frequency Space（正交时频空调制） |
| SINR | Signal-to-Interference-plus-Noise Ratio（信干噪比） |
| UE | User Equipment（用户设备） |
| XL-MIMO | Extremely Large-Scale MIMO（超大规模 MIMO） |
| UMa ／ RMa | Urban Macrocell ／ Rural Macrocell（城市宏蜂窝／农村宏蜂窝） |
| LEO | Low Earth Orbit（低地球轨道） |
| MISO | Multiple-Input Single-Output（多输入单输出） |
| BEV ／ RSU | Bird's-Eye View ／ Roadside Unit（鸟瞰视角／路侧单元） |
| CoT | Chain-of-Thought（思维链） |
| SFT ／ RL | Supervised Fine-Tuning ／ Reinforcement Learning（监督微调／强化学习） |
| MCP | Model Context Protocol（模型上下文协议） |

---

## 表注（统计口径）

| 项目 | 说明 |
|---|---|
| 发表时间 | 正式发表的论文采用正式版在线发表或出版时间。会议记录可采用会议时间，预印本采用 arXiv 首版公开时间。每篇文献的时间依据和链接见“文献总表”。 |
| 排序 | 表格按发表时间从旧到新排列，与编号顺序一致；网页默认从新到旧。来源精确到月或年时显示年月或年份，并以该月或该年的首日作为排序值；同一排序值沿用原表次序。 |
| 第一作者单位 | 按作者署名顺序取第一位。多单位以斜线分隔。各条目的单位依据和来源见“文献总表”，其中标明了由同期论文、会议报告或机构邮箱佐证的记录。 |
| 原文编号 | N01–N105 对应原生无线大模型，P01–P88 对应预训练大模型适配。两组各自独立编号，按发表时间从旧到新编排，最早的一条为 01；原始编号见数据文件的 orig_code 字段，便于与既有表格、报告 PDF 对照。 |
| 含帧结构先验的 PE | 表示位置编码是否利用无线帧结构，例如时隙、子载波或天线排列。× 后括号内为实际采用的位置编码。 |
| 异构 CSI | 表示模型能否处理不同天线数、带宽或子载波数的 CSI 输入。✓ 表示是，× 表示否。 |
| 预训练模型类别 | 按语言、视觉、视觉语言、多模态等模型类别列示。大模型智能体通过提示调用模型；架构迁移指沿用大模型架构并以无线数据预训练。 |
| 参数量 | 原生无线大模型统一以 M（百万）为单位，原表以 B 计值的条目已按 1 B = 1000 M 换算；斜线分隔同项工作中的不同模型规模。预训练大模型适配区分基座、总参数量和可训练参数量。 |
| 数量单位与符号 | 参数量统一以 M（百万）为单位；样本量仍沿用 K＝千、M＝百万、B＝十亿。「—」表示原表未注明或不适用。 |
| 补录条目 | N77–N105、P65–P88 共 53 条由维护者的 Zotero 群组库补入（2026-11-27）：题录信息（标题、作者、出处、时间、DOI/arXiv 链接）取自文献数据库，可直接核验；输入表征、注意力骨架、下游任务为依据摘要的初判；参数量与训练数据多未公开，一律以「—」表示，不参与规模统计与结论推导。这些条目在卡片与矩阵中标注「补录·待核」，核校后去掉标记即转为正式条目。 |

---

## 收录说明

- **范围**：面向无线接入网（RAN）的人工智能大模型研究，含信道估计 / 预测 / 反馈、波束管理、定位、频谱感知、资源分配、接收机、语义与多模态融合等下游任务。
- **数据来源**：条目信息取自各论文原文与出版方记录，字段经统一归一后以 [`data/models.json`](data/models.json) 发布，可直接引用或二次加工。
- **核验方式**：每篇文献的发表时间、第一作者单位均给出依据与来源链接，以出版方记录、OpenAlex DOI 记录、机构邮箱等为准。
- **去重**：同一工作若同时存在预印本与正式版、会议版与期刊版，只保留正式发表的一条，优先级为期刊 > 会议 > arXiv；同一模型的两篇不同论文（如 IEEE Network 短文与 JSAC 长文）按独立条目分别保留，参数量与下游任务分别按各自原文核对；技术路线不同的续作（如 WiFo-2、CSI-CLIP++）同样保留。
- **编号**：N01–N103 为原生无线大模型，P01–P87 为预训练大模型适配，两组各自独立编号。编号按**发表时间从旧到新**编排，最早的一条为 01，两位补零（N01、P01…，满 100 起三位）；时间只精确到月或年时按该月/该年首日排序，同一排序值沿用原表次序。原始编号保留在数据文件的 `orig_code` 字段，便于与既有表格、报告 PDF 交叉对照。
- **补录条目**：其中 51 条由维护者的 Zotero 群组库补入，题录信息（标题、作者、出处、时间、链接）可直接核验；这 51 条已逐一对照论文全文，输入表征、注意力骨架、下游任务、参数量与训练数据均以原文摘要、表格与实验章节为准，卡片与矩阵中标「补录·已核」。原文确实未披露的项仍以「—」表示，不做推算，也不参与规模统计与图表。
- **单位**：参数量统一换算为 **M（百万）**，原表以 B 注明的条目已按 1 B = 1000 M 换算（如 2.4 B → 2400 M），表中不再重复标注单位；「—」表示原表未注明或不适用。

## 贡献方式

仓库为静态站点：数据源在 [`data/models.json`](data/models.json)，页面渲染在 [`assets/app.js`](assets/app.js)。

```bash
# 1.（可选）由原始 Excel 重新生成结构化数据，需自备原表
python tools/build_data.py 源表.xlsx   # 源表 → data/models.json

# 2. 由结构化数据重新生成前端数据与 README
python tools/build_site.py            # data/models.json → assets/data.js + README.md
```

新增或修订条目的最小改动路径：直接在 `data/models.json` 中编辑对应对象，再执行第 2 步；若同时更新了 Excel，则两步都执行。

## 引用

若本索引对你的研究或标准化工作有帮助，请引用：

```bibtex
@misc{cfm2026index,
  title  = {Communication Foundation Models: An Index of Native
            Wireless Foundation Models and Adapted Large Models},
  author = {Mo, Jianhua and {SJTU Wireless AI Lab}},
  year   = {2026},
  note   = {An index of native wireless foundation models
            and adapted large models for wireless access networks},
  url    = {https://github.com/SJTU-WirelessAI-Lab/Communication-Foundation-Models}
}
```

## 许可

本仓库采用**数据与代码分离**的双许可：

| 范围 | 文件 | 许可 |
|---|---|---|
| 数据与文档 | `data/models.json`、`assets/data.js`、`README.md` 及文内各表 | [CC BY 4.0](LICENSE) |
| 站点代码 | `index.html`、`assets/app.js`、`assets/style.css`、`tools/*.py` | [MIT](LICENSE-CODE) |

**CC BY 4.0** 允许复制、再分发、改编，并可用于商业目的，条件是**署名**（给出作者、来源链接与许可链接）并**注明是否作出修改**。建议署名格式：

> 数据来源：Jianhua Mo, SJTU Wireless AI Lab, *Communication Foundation Models: An Index of Native Wireless Foundation Models and Adapted Large Models* (2026), https://github.com/SJTU-WirelessAI-Lab/Communication-Foundation-Models ，许可 CC BY 4.0。

**MIT** 允许在保留版权声明与许可声明的前提下自由使用、修改与再分发站点代码。

> 说明：条目中的论文题目、作者、出版信息等事实性内容，其权利仍归各原文作者与出版方；本许可仅覆盖本仓库自行整理的数据结构、字段取值与文字说明；原始汇总表不在授权范围内，亦不在本仓库中分发。

---

© 2026 SJTU-WirelessAI-Lab · 数据截至 2026-11
