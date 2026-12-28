# Wireless Foundation Models · An Index

> [!IMPORTANT]
> 🌐 **Browse online**
>
> **[sjtu-wirelessai-lab.github.io/Communication-Foundation-Models](https://sjtu-wirelessai-lab.github.io/Communication-Foundation-Models/)**
>
> Searchable, filterable and sortable, with a technical-route comparison matrix and a 中文 / English switch; the Markdown tables below are the static version.

[中文](README.md) ｜ **English**

A systematic compilation of publicly released work on **artificial-intelligence foundation
models for wireless access networks (RAN)** since 2024, covering both **native wireless
foundation models** and **adaptations of pre-trained large models**, with harmonised fields
for **publication date, first-author institution, input representation, attention
architecture, positional encoding, training data and scale, parameter count, and downstream
tasks**, together with full bibliographic sources.

> 📦 **Structured data**: [data/models.json](https://cdn.jsdelivr.net/gh/SJTU-WirelessAI-Lab/Communication-Foundation-Models@main/data/models.json) (jsDelivr CDN, served as `application/json`, ready to fetch)
> ⚖️ **License**: data and documentation [CC BY 4.0](LICENSE), site code [MIT](LICENSE-CODE) — please retain attribution when reusing or redistributing

The index currently covers **208** papers spanning **2024-01 – 2026-12**, with **80** first-author institutions in **19** countries/regions: **119** native wireless foundation models (N001–N119) and **89** adapted pre-trained models (P001–P089).

**Parameter scale.** Among entries with a publicly comparable parameter count (81 native, 39 adapted), the median is **38.6 M** for native models and **300.0 M** for adapted models — a gap of about **7.8×**. Native models are mostly lightweight and task-specific, whereas adapted models inherit the hundred-million to billion scale of language and vision backbones.

![Cumulative distribution of parameter counts](assets/fig-params-cdf-en.png)

**Growth trend.** Within the scope of this index, the cumulative number of native entries overtakes that of adapted entries in **2026-07**.

![Cumulative number of models by publication date](assets/fig-cumulative-en.png)

---

## Contents

- [Overview](#overview)
- [Native wireless foundation models](#native-wireless-foundation-models-119)
- [Adapted pre-trained models](#adapted-pre-trained-models-89)
- [Abbreviations](#abbreviations)
- [Table notes (statistical conventions)](#table-notes-statistical-conventions)
- [Inclusion notes](#inclusion-notes)
- [Citation](#citation)
- [License](#license)

---

## Overview

| Category | Entries | Code range | Time span | Representative route |
|---|---|---|---|---|
| Native wireless foundation models | 119 | N001–N119 | 2024-01 – 2026-12 | Dedicated backbones pre-trained from scratch on wireless data (CSI / IQ / multipath) |
| Adapted pre-trained models | 89 | P001–P089 | 2024-05 – 2026-12 | Language / vision / multimodal backbones reused with lightweight fine-tuning or prompt adaptation |
| **Total** | **208** | — | 2024-01 – 2026-12 | — |

### Distribution

**Native models · input representation** (multi-label)

| Input representation | Entries | Share |
|---|---|---|
| CSI | 75 | 63% |
| Vision / Multimodal | 28 | 24% |
| Other | 16 | 13% |
| IQ / Spectrum | 15 | 13% |
| CIR | 4 | 3% |
| Time Series | 1 | 1% |

**Native models · attention backbone**

| Backbone type | Entries | Share |
|---|---|---|
| Global Transformer attention | 68 | 57% |
| Other | 22 | 18% |
| Sparse / MoE Transformer | 12 | 10% |
| Non-attention backbone (CNN / SSM) | 9 | 8% |
| Local / axial attention | 5 | 4% |
| Linear / SSM (Mamba) | 2 | 2% |
| Local + global hierarchical Transformer attention | 1 | 1% |

Of the 119 native models, **43** (36%) state that they can handle heterogeneous CSI (varying numbers of antennas, bandwidths, or subcarriers); 23 explicitly do not, and the remaining 53 are unlabelled.

**Adapted models · pre-trained backbone family**

| Backbone family | Entries | Share |
|---|---|---|
| GPT-2 family | 29 | 33% |
| — | 22 | 25% |
| LLaMA family | 11 | 12% |
| Other | 7 | 8% |
| Proprietary LLM / agent | 5 | 6% |
| Qwen family | 4 | 4% |
| BERT / T5 family | 3 | 3% |
| Vision / multimodal backbone | 2 | 2% |
| Self-built / architecture transfer | 2 | 2% |
| DeepSeek family | 1 | 1% |
| OPT family | 1 | 1% |
| Mamba family | 1 | 1% |
| Gemma family | 1 | 1% |

**Adapted models · model category**

| Category | Entries | Share |
|---|---|---|
| Language model | 52 | 58% |
| Multimodal model | 12 | 13% |
| LLM agent | 12 | 13% |
| Architecture transfer | 5 | 6% |
| Vision-language model | 4 | 4% |
| Vision model | 3 | 3% |
| Survey | 1 | 1% |

**First-author institutions (≥2 entries)**

| Institution | Entries |
|---|---|
| Peking University | 22 |
| Southeast University | 19 |
| Tsinghua University | 14 |
| Beijing University of Posts and Telecommunications | 9 |
| University of Calgary | 8 |
| Peng Cheng Laboratory | 6 |
| Arizona State University | 5 |
| Shanghai Jiao Tong University | 5 |
| Nanjing University of Aeronautics and Astronautics | 4 |
| Beijing Jiaotong University | 4 |
| Zhejiang University | 4 |
| Khalifa University | 4 |
| Queen Mary University of London | 4 |
| Xidian University | 4 |
| Shanghai University | 3 |
| Nanyang Technological University | 3 |
| Imperial College London | 3 |
| Seoul National University | 3 |
| The Hong Kong University of Science and Technology | 3 |
| Yonsei University | 3 |
| Nanjing University | 3 |
| Huazhong University of Science and Technology | 3 |
| Nokia Bell Labs | 2 |
| Southern University of Science and Technology | 2 |
| University of California, Irvine | 2 |
| Chalmers University of Technology | 2 |
| University of Ottawa | 2 |
| Xi'an Jiaotong University | 2 |
| The University of Hong Kong | 2 |
| University of Luxembourg | 2 |
| National University of Defense Technology | 2 |
| Beijing Institute of Technology | 2 |
| KTH Royal Institute of Technology | 2 |
| The Chinese University of Hong Kong, Shenzhen | 2 |
| Korea University | 2 |
| North Carolina State University | 2 |

---

## Native wireless foundation models (119)

Dedicated backbones that take wireless data (CSI / IQ / multipath) as input and are pre-trained or trained from scratch on wireless data. Ordered by publication date, oldest first, matching the code order.

| Code | Model | Published | First-author institution | Input | Heterogeneous CSI | Params (M) | Downstream tasks |
|---|---|---|---|---|---|---|---|
| N001 | **SWiT** | 2024-01-08 | TU Wien | Space–frequency-domain CSI | ✓ | 1.86 | Wireless positioning, path-loss prediction |
| N002 | **6G-Oriented CSI-Based Multi-Modal…** | 2024-06-09 | Nokia Bell Labs | CSI, vision + CSI | — | 42.6 | LoS/NLoS identification, wireless positioning |
| N003 | **TF-PT** | 2024-10-14 | Fraunhofer Institute for Integrated Circuits | Multi-BS CIR (time × antenna) | × | 15 | 5G indoor positioning |
| N004 | **FM-Fi** | 2024-11-04 | Southern University of Science and Technology | mmWave radar point cloud + images | — | 7.0 | Cross-modal RF human activity recognition (zero-/few-shot) |
| N005 | **MSM FoundationModel** | 2024-12-08 | University of Calgary | OTA IQ spectrograms | — | — | Spectrum reconstruction, NR-LTE signal segmentation |
| N006 | **BERT4MIMO** | 2025-01-03 | University of Stavanger | Space–frequency-domain CSI | ✓ | 113.8 | CSI reconstruction |
| N007 | **WiFo** | 2025-03-19 | Peking University | CSI | ✓ | 86.1 | Channel prediction |
| N008 | **SpectrumFM** | 2025-05-02 | Nanjing University of Aeronautics and Astronautics | IQ spectrum sequences | — | — | Modulation classification, standard recognition, spectrum sensing, anomaly detection |
| N009 | **A Multi-Task Foundation Model for…** | 2025-05-14 | University of California, Irvine | CSI (MISO-OFDM) | — | — | Beam selection, channel estimation, LoS/NLoS identification |
| N010 | **LWLM** | 2025-05-15 | Chalmers University of Technology | CSI (CFR) | — | 5.27 | ToA / AoA estimation, single- and multi-station positioning |
| N011 | **FoundationModel (communication systems)** | 2025-05-20 | MediaTek Research | Slot-level communication features | — | 5 / 30 / 100 | Feature prediction and interpolation: rank, precoder, Doppler, delay profile |
| N012 | **LWM** | 2025-05-26 | Arizona State University | Space–frequency-domain CSI | × | 0.6 / 2.5 | Beam prediction, LoS classification |
| N013 | **CSI-CLIP** | 2025-05-26 | Shanghai University | Space–frequency-domain CSI + delay-domain CIR | × | 23.5 | Positioning, beam management, LoS/NLoS identification |
| N014 | **ViT-enabled MSM** | 2025-06-08 | University of Calgary | OTA IQ spectrograms | — | 38–302 encoder (45–328 total) | Spectrum reconstruction, WiFi human activity recognition, NR-LTE segmentation |
| N015 | **WirelessGPT** | 2025-06-13 | Peng Cheng Laboratory | Space–time–frequency-domain CSI | ✓ | 79.6 | Channel estimation, channel prediction, human activity recognition, environment reconstruction |
| N016 | **FoundationModel (multi-task prediction)** | 2025-07-08 | Southeast University | Space–time–frequency-domain CSI | ✓ | — | Channel prediction, angle prediction, traffic prediction |
| N017 | **FM-Fi 2.0** | 2025-07-28 | Southern University of Science and Technology | mmWave point cloud + images | — | 8.0 | Multi-person activity recognition, target grouping / tracking |
| N018 | **MAEPD** | 2025-08-06 | Zhejiang University of Technology | DAS space–time / time–frequency images | — | 85.803 | DAS-based gait, perimeter intrusion, pipeline-leak and whale-call recognition |
| N019 | **WavesFM** | 2025-08-20 | University of Calgary | Spectrograms + WiFi / 5G CSI | ✓ | 38 (encoder) / 45 (total) | Human sensing, RF classification, 5G positioning, MIMO-OFDM channel estimation |
| N020 | **Foundation Model (MIMO precoding)** | 2025-09-01 | Polytechnique Montréal | Spatial-domain CSI (multi-user MIMO) | × | — | User-level rate–power trade-off in massive MIMO precoding |
| N021 | **BERT4beam** | 2025-09-14 | Beijing Jiaotong University | Spatial-domain CSI (user × antenna channel matrices) | ✓ | — | Energy-efficiency, sum-rate and max-min-rate beamforming |
| N022 | **MobiGPT** | 2025-09-17 | Tsinghua University | Cell traffic / application traffic / RSRP time series | — | 3–200 (about 50 at best) | Base-station traffic, application usage and RSRP prediction |
| N023 | **Filter-and-Attend** | 2025-09-19 | Peng Cheng Laboratory | Space–time–frequency-domain CSI | × | — | Time-domain channel prediction, frequency-domain channel prediction, outdoor localization |
| N024 | **Masked pre-training localization model** | 2025-11-01 | China Mobile Shaanxi | Spatial-domain CSI (antennas × subcarriers) | × | — | Indoor positioning |
| N025 | **WMLM** | 2025-11-17 | Beijing University of Posts and Telecommunications | Images / GPS / beam sequences | — | about 2,400 | Multimodal beam prediction |
| N026 | **WiCo-PG** | 2025-11-19 | Peking University | RGB → path-loss maps | — | 169.7（Base） | Cross-band / altitude path-loss map generation |
| N027 | **WTR** | 2025-11-21 | Ghent University | IQ + UWB CIR | — | — | Radio-standard recognition, UWB positioning, LoS/NLoS identification |
| N028 | **FM Wi-Fi Sensing** | 2025-11-24 | University of New South Wales | Time–frequency-domain heterogeneous WiFi CSI amplitude | ✓ | — | Human activity recognition, gesture recognition, user identification |
| N029 | **WirelessGPT** | 2025-12-04 | Peng Cheng Laboratory | Space–time–frequency-domain CSI (CIR / CFR) | ✓ | 79.5 | Channel estimation, channel prediction, human activity / identity recognition, environment reconstruction, target tracking |
| N030 | **Prompt-Enabled LAM** | 2025-12-12 | Southeast University | Angle–delay-domain CSI | × | 2.464–2.530 | CSI feedback / reconstruction (scene-distribution prompting) |
| N031 | **WMFM** | 2025-12-29 | University of Ottawa | Space–frequency-domain CSI + RGB | × | about 28.2 | LoS/NLoS classification, 3-D positioning |
| N032 | **SoM** | 2026 | Peking University | Vision + CSI | — | — | Path-loss prediction, integrated sensing-and-communication multimodal generation |
| N033 | **Explainable Cross-Modal Foundation…** | 2026 | Nanjing University of Aeronautics and Astronautics | Vision + CSI | ✓ | 126 | ISAC channel estimation |
| N034 | **Digital Twin-Based Channel Generat…** | 2026 | Southeast University | — | — | 44.19 | Channel extrapolation and estimation, wireless positioning, scene classification |
| N035 | **CSI-Diff** | 2026 | Tsinghua University | CSI | × | 500.4 | Temporal CSI prediction, spatial/frequency CSI reconstruction |
| N036 | **WiFo-MUD** | 2026-01-02 | Peking University | Received signals + estimated CSI (multi-user) | ✓ | 1.29 / 3.92 / 5.83 | Heterogeneous multi-user demodulation |
| N037 | **CSI-MAE** | 2026-01-07 | Shanghai University | Space–frequency-domain CSI | ✓ | 85.8 / 303.3 | Channel prediction, CSI feedback, user positioning |
| N038 | **WiFo-E** | 2026-01-14 | Peking University | Space–frequency-domain CSI (heterogeneous FDD channel matrices) | ✓ | 11.20 | End-to-end FDD precoding |
| N039 | **ICWLM** | 2026-01-19 | Zhejiang University | Spatial-domain CSI or space–time-domain CSI | ✓ | 10.6 | Multi-user precoding, channel prediction |
| N040 | **HeterCSI** | 2026-01-26 | Beijing University of Posts and Telecommunications | Space–time–frequency-domain CSI | ✓ | 69.9 | Channel reconstruction, channel prediction |
| N041 | **WirelessJEPA** | 2026-01-28 | University of Calgary | Multi-antenna raw IQ | — | about 0.342 (encoder) | Modulation / AoA recognition, RF fingerprinting, GNSS interference, WiFi protocol and 5G interference recognition |
| N042 | **RF-MatID** | 2026-01-28 | Nanyang Technological University | VNA time-/frequency-domain RF measurements | — | — | RF material recognition (16 subclasses / 5 superclasses) |
| N043 | **MMFM4WCS** | 2026-02-03 | Princeton University | Spatial-domain CSI + scene geometry + receiver positions | × | — | Positioning, MU-MIMO precoding / beams, SU-MIMO transmit-receive beams |
| N044 | **AM-FM** | 2026-02-04 | ADT Research | Time–frequency-domain WiFi CSI amplitude | ✓ | 2 / 5 / 12 | Nine environmental sensing tasks including presence, activity and location |
| N045 | **IQFM** | 2026-02-06 | University of Calgary | Multi-antenna raw IQ | — | 0.342 | Modulation / AoA recognition, RF fingerprinting, beam prediction |
| N046 | **Tiny-WiFo** | 2026-02-12 | Peking University | Space–time–frequency-domain CSI | ✓ | 5.5 | Time- / frequency-domain channel prediction |
| N047 | **RF-GPT** | 2026-02-16 | Khalifa University | Spectrograms (IQ → time–frequency images) | — | 7000 | Modulation recognition, spectrum and interference recognition, waveform generation |
| N048 | **WWM** | 2026-03-26 | China Mobile Research Institute | Space–time–frequency-domain CSI + point cloud + trajectories | ✓ | — | CSI time-domain prediction, feedback, frequency-domain prediction, beam prediction, positioning |
| N049 | **MCM** | 2026-03-27 | Xi'an Jiaotong University | Partially missing CSI | — | 5–1000 | CSI feedback, prediction, estimation |
| N050 | **WiMamba** | 2026-03-27 | Ben-Gurion University of the Negev | Space–frequency-domain CSI | ✓ | 2.5 | LoS/NLoS identification, beam prediction, channel interpolation, positioning |
| N051 | **JEPA-MSAC** | 2026-03-31 | Great Bay University | Images / radar / LiDAR / GPS / beams | — | — | Position tracking, beam prediction, RSSI prediction |
| N052 | **GFM** | 2026-04-08 | Southeast University | Wireless interference maps | — | 6.3–50.3 | Multi-objective power control / radio resource allocation |
| N053 | **WiFo-CF** | 2026-04-10 | Peking University | Space–frequency-domain CSI (heterogeneous users / antennas / subcarriers) | ✓ | 0.10–3.89 active / 1.73–14.18 total | CSI feedback |
| N054 | **FARM** | 2026-04-19 | The Hong Kong University of Science and Technology (Guangzhou) | — | — | 63.93 | Aerial radio map estimation |
| N055 | **WiFo-MiSAC** | 2026-04-20 | Peking University | Vision + CSI | ✓ | 27.72 | Channel estimation, channel prediction, beam prediction, range and AoA estimation |
| N056 | **3D-RoPE** | 2026-05-01 | Beijing University of Posts and Telecommunications | Space–time–frequency-domain CSI | ✓ | 71.3 | CSI reconstruction, channel prediction |
| N057 | **Foundation Model (scaling study)** | 2026-05-08 | National Taiwan University | Space–frequency-domain CSI matrices | × | 0.104–150 | Channel reconstruction / estimation with pilot-aided test-time training |
| N058 | **SiFo** | 2026-05-15 | The University of Hong Kong | CSI | — | — | Site-specific CSI feedback |
| N059 | **PilotWiMAE** | 2026-05-19 | University of California, Irvine | CSI | — | 1.59 | Channel estimation |
| N060 | **CSI-4CAST** | 2026-05-19 | Georgia Institute of Technology | Space–time–frequency-domain CSI | ✓ | 21.914（TDD）/ 38.636（FDD） | Robustness and generalization evaluation of TDD / FDD channel prediction |
| N061 | **LWM-CDE** | 2026-05-22 | Arizona State University | — | — | — | Channel representation and dataset transferability assessment |
| N062 | **ComHymba** | 2026-05-22 | Beijing Jiaotong University | Space–time–frequency-domain CSI | ✓ | 100–800 | Prediction, estimation, UL-DL inference, positioning, path loss, LoS, scene, beam management |
| N063 | **Multimodal-WFMs** | 2026-05-24 | University of Calgary | Spectrograms / CSI + raw IQ | — | 6.32 (encoder) / 7.11 (with decoder) | RF fingerprinting, interference detection / classification, human sensing, signal classification, 5G positioning |
| N064 | **LWM-Spectro** | 2026-05-24 | Arizona State University | Baseband IQ spectrograms | — | — | Modulation classification, joint SNR / Doppler classification |
| N065 | **FM-RME** | 2026-05-24 | Georgia State University | Space–time–frequency radio maps | — | — | Space / time / spectrum radio map estimation, zero-shot transfer |
| N066 | **LWM-Temporal** | 2026-05-24 | Arizona State University | Angle–delay–time-domain CSI | × | — | Channel prediction |
| N067 | **SpikeWFM** | 2026-05-28 | Peng Cheng Laboratory | Space–time–frequency-domain CSI | × | 3.5 / 20 / 80 | Robust channel prediction |
| N068 | **PFM** | 2026-06-01 | Southeast University | Space–time–frequency-domain CSI | ✓ | 24.0 (estimator); about 200 for the original PFM | Predictive channel estimation / channel prediction |
| N069 | **RA-LWLM** | 2026-06-01 | Chalmers University of Technology | Space–frequency-domain CSI (with angle–delay fingerprints) | ✓ | — | Retrieval-augmented in-context positioning |
| N070 | **LatentWave** | 2026-06-04 | University of Calgary | Spectrograms / space–frequency-domain CSI | ✓ | 6.4 (encoder) | RF classification, 5G positioning, beam prediction, LoS/NLoS identification |
| N071 | **RAFC (lightweight adaptive feature composition)** | 2026-06-09 | Peng Cheng Laboratory | Space–time–frequency-domain CSI | × | Backbone 0.57–6.80; RAFC 0.003–0.049 | Channel estimation, channel prediction, beam prediction, localization |
| N072 | **HS-PINNnet** | 2026-06-20 | Southeast University | Space–frequency-domain CSI → angle–delay-domain CSI | × | — | CSI feedback / reconstruction, multipath parameter estimation |
| N073 | **CSI-CLIP++** | 2026-06-24 | Xi'an Jiaotong-Liverpool University | Space–frequency-domain CSI + delay-domain CIR | × | 23.5 / 86.6 / 304.3 | LoS/NLoS identification, beam prediction, positioning |
| N074 | **WiCo-MG** | 2026-07-03 | Peking University | RGB → multipath parameter maps | — | 13.15–887.52 | Generation of multipath parameters such as power, delay, AoD / AoA |
| N075 | **Foundation Models (early exits)** | 2026-07-06 | University of Calgary | Multi-antenna raw IQ | — | — | Modulation / interference classification, RF fingerprinting, AoA estimation, beam prediction |
| N076 | **MUSE-FM** | 2026-07-08 | Tsinghua University | Spatial-domain CSI / time–frequency-domain CSI | ✓ | 134.4 | Channel estimation, MIMO detection, decoding, multi-user precoding, positioning |
| N077 | **FM-Receiver** | 2026-07-14 | Tsinghua University | PUSCH resource grid + LLR | — | 2.84–86.66 (base 38.98) | Channel estimation, equalization, demapping, channel decoding |
| N078 | **M3F-UAV** | 2026-07-15 | Shanghai Jiao Tong University | Space–frequency-domain CSI + RGB / depth / LiDAR / poses | × | 99.138 | UAV positioning, beam prediction, CSI prediction |
| N079 | **WFM** | 2026-07-18 | Imperial College London | Space–frequency-domain CSI (user–antenna–subcarrier) | ✓ | 19.08–41.37 | Channel estimation, beamforming, user scheduling, beam selection |
| N080 | **LMM-EMM** | 2026-07-20 | Seoul National University | Images / trajectories / maps / CKM | — | about 7,000 | Environment-aware mobility management: handover, trajectory / capacity map prediction |
| N081 | **JEPA-CFM** | 2026-07-22 | Shanghai University | Spatial-domain CSI (FAS ports × BS antennas) | × | — | Spatial channel extrapolation, wireless positioning |
| N082 | **FM (cross-band CSI reconstruction)** | 2026-07-24 | Shanghai Jiao Tong University | Space–frequency-domain CSI (angle–delay power spectrum) | ✓ | 40.7 | Cross-band CSI reconstruction |
| N083 | **WiFo-M²** | 2026-07-29 | Peking University | Space–time–frequency-domain CSI (alignment target) + RGB / LiDAR | ✓ | 0.07 (LiDAR) / 9.62 (image) | Beam prediction, channel estimation / interpolation / prediction, positioning |
| N084 | **Point2Radio** | 2026-08-03 | The Hong Kong University of Science and Technology | Vision + CSI | — | 29.8 | Cross-scenario wireless field prediction, environment reconstruction |
| N085 | **MultiPathFormer** | 2026-08-05 | Carnegie Mellon University | Multipath parameters (path gain, delay, angle) | — | 35.5 | Channel estimation, beam prediction, wireless positioning, LoS identification |
| N086 | **WiFo-INR** | 2026-08-08 | Peking University | CSI, vision + CSI | — | — | Channel estimation, channel prediction, CSI feedback |
| N087 | **A JEPA-Based Field-Layer World Mod…** | 2026-08-10 | Khalifa University | CSI | — | — | Channel prediction, channel estimation, cross-frequency reconstruction |
| N088 | **WiFo-2** | 2026-08-17 | Peking University | Space–time–frequency-domain CSI | ✓ | 8.3–100.86 (50.86 active in the largest model) | 12 CSI tasks: estimation, prediction, feedback, positioning, beamforming, detection and more |
| N089 | **Channel2World** | 2026-08-18 | Yonsei University | CSI, IQ / spectrum | — | 9.2 | Wireless positioning, environment-level representation |
| N090 | **LASCO** | 2026-08-31 | Southeast University | Space–frequency-domain CSI | × | — | CSI feedback / reconstruction for new environments |
| N091 | **WMFM-OOD** | 2026-09-01 | University of Ottawa | Space–frequency-domain CSI + RGB | × | about 28.2 (23.5 + 4.7) | Out-of-distribution detection for WMFM |
| N092 | **A Graph Foundation Model for Large…** | 2026-09-06 | Southeast University | Received signals and channel matrices | ✓ | 2.19 | Massive MIMO detection |
| N093 | **TokenCom** | 2026-09-23 | Hunan Normal University | Vision–language tokens | — | about 2,000 (TaiChi) | VQA, text classification, image / video reconstruction, token-based communication |
| N094 | **WM4ISAC** | 2026-10-06 | University of Luxembourg | Beam and channel observation sequences | — | — | ISAC beam and blockage prediction |
| N095 | **CMLP** | 2026-10-06 | Zhejiang Provincial Key Laboratory of Multimodal Communication Networks and Intelligent Information Processing, Zhejiang University | Space–time–frequency-domain CSI | × | 0.313–0.513 | Unified channel inference: estimation, interpolation, prediction, feedback |
| N096 | **FPM** | 2026-10-07 | Southeast University | CKM map | — | — | Multi-configuration CKM construction / completion |
| N097 | **LWM-TF** | 2026-10-14 | Arizona State University | — | — | 9.58 | Channel estimation, modulation recognition |
| N098 | **LWMa** | 2026-10-16 | Tsinghua University | Angle–delay-domain CSI | — | 1.1 | Channel feedback, channel interpolation, LoS/NLoS identification, wireless positioning |
| N099 | **AWM** | 2026-10-16 | Zhejiang University | CSI | ✓ | 6.38 | Channel acquisition (in-band interpolation, cross-band prediction), wireless positioning |
| N100 | **ReQuestNet** | 2026-10-19 | Qualcomm AI Research | Time–frequency-domain resource-grid CSI | ✓ | about 1.2 + 0.6 × number of refinement modules | 5G NR channel estimation |
| N101 | **CFG-enriched RFM** | 2026-10-23 | Ericsson R&D India | Frequency-domain CFR (real/imaginary patch tokens) + channel configuration CFG tokens | ✓ | — | LoS/NLoS classification, timing advance (TA) estimation, beam selection |
| N102 | **WiPo** | 2026-11-01 | Peking University | CSI, vision + CSI | ✓ | — | Cooperative sensing, semantic feature transmission |
| N103 | **Channels4World** | 2026-11-08 | Yonsei University | Other | — | — | Pre-training and cross-environment generalization evaluation of wireless foundation models |
| N104 | **AirFM-DDA** | 2026-11-09 | Shanghai Jiao Tong University | Delay–Doppler–angle-domain CSI | ✓ | 62.6–140.5 | Channel estimation, channel prediction, beam prediction, LoS classification |
| N105 | **ConsisFormer** | 2026-11-11 | Peng Cheng Laboratory | Space–time–frequency-domain CSI | × | 9.6 | Channel prediction, beam prediction, positioning, LoS classification |
| N106 | **AWF** | 2026-11-12 | Nanyang Technological University | Channel gains / noise / constraint sets | — | — | Adversarial water-filling power / resource allocation |
| N107 | **WiFo-R** | 2026-11-14 | Peking University | CSI | ✓ | 26.4 | Channel estimation, channel prediction, CSI feedback, LoS/NLoS identification |
| N108 | **WiFo-D** | 2026-11-19 | Peking University | CSI | ✓ | 16.0 | CSI feedback, channel prediction, beam management, wireless positioning |
| N109 | **DiffRM** | 2026-11-30 | Tsinghua University | Radio map + building map + metadata + text prompt | — | — | Multi-band radio map prediction and imputation |
| N110 | **GenSpectraLM-3D** | 2026-12-01 | Nanjing University of Aeronautics and Astronautics | Sparse measurements + environment geometry | — | — | 3-D spectrum map construction, few-shot generalization |
| N111 | **FoCI-UniX** | 2026-12-01 | Shanghai Jiao Tong University | CSI | ✓ | 40.7（B）/7.7（S） | Cross-band CSI reconstruction, multi-rate CSI feedback, target-band beam prediction |
| N112 | **WiFo-MiWorld** | 2026-12-03 | Peking University | CSI, vision + CSI | — | 115.09 (total) / 13.21 (trainable) | RGB generation, channel prediction, ego-trajectory planning |
| N113 | **SenseAll** | 2026-12-07 | Beijing Institute of Technology | Raw heterogeneous wireless signals (UWB, mmWave radar, Wi-Fi CSI, raw I/Q) | ✓ | — | human activity recognition, gesture recognition, human pose estimation, modulation classification, RF fingerprinting |
| N114 | **ChannelFM-GT** | 2026-12-08 | Inner Mongolia University | Coordinate radiation maps + material-aware point clouds + Tx/Rx locations | × | — | Multipath parameter prediction, wideband channel reconstruction, unseen-scene generalization |
| N115 | **WWM** | 2026-12-09 | National University of Defense Technology | CSI + UE trajectories + 3-D point clouds | — | — | CSI prediction, CSI feedback, beam prediction, localization, wireless environment reconstruction |
| N116 | **UniRM** | 2026-12-14 | Hunan University | Sparse measurements + building layouts + band/altitude prompts | — | 690 | Multiband 3-D radio map construction, cross-environment zero-shot generalization |
| N117 | **LoRM-WFM** | 2026-12-14 | Beijing University of Posts and Telecommunications | CSI | — | 21.43 | Channel reconstruction, channel prediction, wireless localization |
| N118 | **UniRadio** | 2026-12-21 | Khalifa University | Raw I/Q samples (128–16,384-sample windows) | — | 25 (S) / 114 (M) | modulation and protocol recognition, transmitter identification, radar/jamming detection, signal parameter estimation, spectrum occupancy assessment |
| N119 | **TempoWiMAE** | 2026-12-22 | Universitat Pompeu Fabra | Complex CSI sequences (16×32×32: time × subcarrier × antennas) | ✓ | 0.373 (0.21 encoder) | channel estimation, channel prediction, cross-frequency beam prediction, vision-aided localization |

> Note: 6G-Oriented CSI-Based Multi-Modal… (N002) — ViT backbone 42.6 M; downstream MLP adapter about 0.5 M.
> Note: WiFo (N007) — WiFo-Large 86.1 M; the family also has Tiny 0.3 / Little 1.4 / Small 5.5 / Base 21.6 M.
> Note: LWLM (N010) — LWLM encoder 5.27 M; localization decoder 0.07 M.
> Note: WirelessGPT (N029) — Backbone 79.5 M + 2.1 M downstream adaptation (Table III); the text overview quotes 80 M.
> Note: Explainable Cross-Modal Foundation… (N033) — 17 M trainable + 109 M frozen (only the last two Transformer layers are fine-tuned).
> Note: Digital Twin-Based Channel Generat… (N034) — Base model 44.19 M plus a 10.25 M multi-time fusion module; sizes span 14.78–52.60 M.
> Note: RF-GPT (N047) — RF-GPT-7B (fine-tuned Qwen2.5-VL); a 3B version is also reported.
> Note: FARM (N054) — FARM-base 63.93 M (Table 6); a FARM-large variant is also reported.
> Note: WiFo-MiSAC (N055) — 27.72 M in total; 13.05–17.23 M activated per modality (Table XI).
> Note: PilotWiMAE (N059) — Encoder with 1,594,658 parameters (Tables III / IV).
> Note: RAFC (lightweight adaptive feature composition) (N071) — WGPT backbone 6.80 M + RAFC 0.049 M; LWM v1.1 backbone 2.47 M + RAFC 0.012 M; ContraWiMAE backbone 0.57 M + RAFC 0.003 M.
> Note: MultiPathFormer (N085) — 35.5 M with environment RAG; 35.26 M without RAG.
> Note: Channel2World (N089) — Environment encoder about 9.2 M; downstream fine-tuned model about 1.8 M.
> Note: A Graph Foundation Model for Large… (N092) — GFM 2.19 M; 2.03 M without the MPNN, 0.11 M without the graph Transformer.
> Note: LWM-TF (N097) — Encoder 8.46 M + decoder 1.12 M.
> Note: LWMa (N098) — Distributed deployment: 0.77 M at the UE + 0.33 M at the BS (Table VI, varies slightly by task).
> Note: AWM (N099) — 6.38 M in the default configuration; the 15 ResMLP baselines total 32.1 M.
> Note: WiPo (N102) — Unified backbone; adapting to a new task adds only about 1–2 M parameters.
> Note: WiFo-R (N107) — 26.40 M with the shared recurrent structure; 87.85 M when stacked without sharing (Table V).
> Note: WiFo-D (N108) — Large variant 15.999 M; five sizes spanning 0.263–15.999 M.
> Note: FoCI-UniX (N111) — Default B model 40.7 M; S model 7.7 M; CSI-feedback adaptation 56.45 M.
> Note: WiFo-MiWorld (N112) — 115.09 M total; 13.21 M trainable (LoRA).
> Note: LoRM-WFM (N117) — 21.43 M (3.42 GFLOPs, 14.46 ms per batch).
---

## Adapted pre-trained models (89)

Language / vision / vision-language / multimodal backbones or agents reused for wireless tasks through prompting, LoRA, partial unfreezing, or architecture transfer. Ordered by publication date, oldest first, matching the code order.

| Code | Model | Published | First-author institution | Category | Pre-trained backbone | Params (M) | Downstream tasks |
|---|---|---|---|---|---|---|---|
| P001 | **Mixture of Experts for Intelligent** | 2024-05-01 | Nanyang Technological University | Language model | — | — | Network autonomy and resource allocation (MoE expert orchestration) |
| P002 | **WirelessLLM** | 2024-06-01 | The Hong Kong University of Science and Technology | Multimodal model | — | — | Wireless knowledge alignment and task orchestration (spectrum, resource allocation, etc.) |
| P003 | **LLM4CP** | 2024-06-25 | Peking University | Language model | GPT-2 Small, first 6 layers | about 82.9 total; about 1.8 trainable | UL → DL CSI mapping, TDD / FDD channel prediction |
| P004 | **LLM-Empowered Resource Allocation…** | 2024-08-06 | Yonsei University | Language model | — | — | Resource allocation |
| P005 | **LLM Agents as 6G Orchestrator** | 2024-09-21 | Nokia Bell Labs | LLM agent | — | Base 70,000 | Physical-layer task orchestration (CSI feedback, channel estimation, etc.) |
| P006 | **Foundation Model-Aided Channel-Ada…** | 2025 | Southeast University | Language model | — | — | Video semantic communication (channel-adaptive) |
| P007 | **Physics-Guided Language Model via…** | 2025 | National University of Defense Technology | Multimodal model | — | 67.77 | Path-loss prediction |
| P008 | **LLM-Empowered Near-Field Communica…** | 2025 | Tsinghua University | Language model | GPT-2 family | — | Near-field multi-user precoding |
| P009 | **Large Model at Edge** | 2025 | Queen Mary University of London | Language model | — | — | Generative task offloading and resource allocation |
| P010 | **RadioLLM** | 2025-01-28 | Xidian University | Language model | GPT-2; benchmarked against BERT and LLaMA3 | — | Cognitive-radio modulation recognition, multi-task signal processing |
| P011 | **BP-LLM** | 2025-02-19 | Southeast University | Language model | GPT-2, frozen backbone + prompt-as-prefix | — | Beam prediction, generalization across BS configurations |
| P012 | **CSI-GPT** | 2025-03-01 | Beijing Institute of Technology | Language model | — | 32.6 | Downlink CSI acquisition (channel estimation and feedback) |
| P013 | **2DLAM** | 2025-03-04 | Beijing University of Posts and Telecommunications | Vision model | ImageGPT-large; 2/4/6/8-layer ablation | 59.27–229.24 total; 172.56 for 6 layers; 1.82 trainable | Joint delay–Doppler estimation |
| P014 | **Large Language Model Based Multi-O…** | 2025-04-01 | KTH Royal Institute of Technology | Language model | — | — | ISAC multi-objective optimization (UAV trajectory and power) |
| P015 | **LLM-OptiRA** | 2025-05-04 | Southeast University | Language model | — | — | Non-convex resource allocation optimization (code generation) |
| P016 | **LLM4Equalization** | 2025-05-06 | Nanjing University | Architecture transfer | GPT-2-style decoder Transformer (sequence model) | — | Distributed MIMO equalization, in-context learning |
| P017 | **Towards Agentic AI Networking in 6** | 2025-05-11 | Huazhong University of Science and Technology | LLM agent | — | — | Network autonomy and multi-agent collaboration |
| P018 | **Multi-Modal Large Models Based Bea** | 2025-06-06 | Beijing University of Posts and Telecommunications | Multimodal model | DeepSeek family | 1000 | mmWave beam prediction |
| P019 | **LLM-CF** | 2025-06-08 | Seoul National University | Language model | LLM | — | CSI feedback exploiting temporal and bidirectional correlation |
| P020 | **DeepForm** | 2025-06-10 | The Chinese University of Hong Kong, Shenzhen | Language model | Qwen2.5-7B-Instruct | Base 7,000 | Mathematical modeling and formula reasoning for communication systems |
| P021 | **M2BeamLLM** | 2025-06-17 | Korea University | Language model | Distilled GPT-2 (vs. BERT); multi-sensor encoding front-end | 62.3–147.3 trainable (varies with the number of unfrozen layers) | Beam prediction aided by RGB / radar / LiDAR / GPS |
| P022 | **Large AI model for delay-Doppler d…** | 2025-07-01 | Nanjing University | Language model | — | — | OTFS delay–Doppler-domain channel prediction |
| P023 | **LLM4WM** | 2025-07-03 | Peking University | Language model | GPT-2 Small, first 6 layers; MoE-LoRA | 88.71 total; 1.13 trainable | Wireless multi-task learning: channel processing and beam-related tasks |
| P024 | **LVM4CSI** | 2025-07-07 | The Hong Kong University of Science and Technology | Vision model | DINO-X; ConvNeXt Tiny / Base / XLarge | Task heads: HAR 5,383–28,679, positioning 33,634; total depends on the backbone | Channel estimation, HAR, user positioning |
| P025 | **AI2MMUM** | 2025-08-01 | Shanghai Jiao Tong University | Multimodal model | — | Base 7,000 | Precoding, beam management, wireless positioning, ISAC |
| P026 | **ASLLM** | 2025-08-01 | Innovation Academy for Microsatellites, Chinese Academy of Sciences | Language model | GPT-2; adaptive sparse-attention adaptation | 85.67 total; 2.58 trainable | Satellite channel prediction |
| P027 | **LLM4TS** | 2025-08-03 | Tsinghua University | Language model | GPT-2 Small, first 6 layers | — | Maritime radar target detection |
| P028 | **SA-LLM4CP** | 2025-08-19 | Guangdong University of Technology | Language model | GPT-2 | — | Sensing-aided channel prediction |
| P029 | **LLM+FAS** | 2025-08-20 | Harbin Institute of Technology | Survey | Survey of GPT / LLaMA and other models | n/a | Survey of LLM applications in fluid-antenna systems |
| P030 | **LLM-Rx** | 2025-09-01 | Beijing Jiaotong University | Language model | LLM-based receiver | — | Pilot-free OTFS transceiving, implicit channel detection |
| P031 | **LLM for joint user association and beamforming** | 2025-09-05 | KTH Royal Institute of Technology | LLM agent | OpenAI o1; compared with GPT-4-Turbo, Claude 3.5, Gemini 2.0 | Proprietary, not disclosed | Joint user association and beamforming |
| P032 | **SCA-LLM** | 2025-09-09 | University of Luxembourg | Language model | GPT-2 Small, first 6 layers | — | Spectrum-attention-aided MIMO-OFDM channel prediction |
| P033 | **RadarLLM（RadarPLM）** | 2025-09-15 | Tsinghua University | Language model | GPT-2, 4 layers | 69.39 total; 2.46 trainable | Preference-aware maritime radar target detection |
| P034 | **SignalLLM** | 2025-09-21 | Tsinghua University | LLM agent | GPT-4o; GPT-2 for source coding | GPT-4o not disclosed | Modulation recognition, radar detection, HAR, source compression |
| P035 | **ChannelGPT** | 2025-09-25 | Beijing University of Posts and Telecommunications | Multimodal model | ChannelGPT (framework spans GPT, LLaMA, MoE) | — | Channel generation and prediction, environment intelligence |
| P036 | **CPLLM&BFLLM** | 2025-10-12 | Queen Mary University of London | Language model | OPT-350M; compared with OPT-125M / 1.3B | Base 350; 339.789 total and 2.52% trainable with LoRA r=8 | Satellite channel prediction, predictive beamforming |
| P037 | **Port-LLM** | 2025-10-14 | Huazhong University of Science and Technology | Language model | GPT-2 Small, first 6 layers; LoRA and prompting | — | Fluid-antenna port prediction (journal version) |
| P038 | **BeamLLM** | 2025-10-19 | Korea University | Language model | GPT-2; YOLOv4 vision front-end | 178.304 total; 53.864 trainable | Vision-aided mmWave beam prediction |
| P039 | **LLM4XCE** | 2025-10-23 | Nanjing University of Aeronautics and Astronautics | Language model | GPT-2 Small; top 2 blocks fine-tuned | 126 total; 17 trainable, 109 frozen | XL-MIMO channel estimation |
| P040 | **Multi-task LLM** | 2025-10-27 | Tsinghua University | Language model | LLaMA2-7B; compared with GPT-2 | Base 7,000; about 23.971 trainable | Signal detection, precoding, channel prediction |
| P041 | **GPT2+FAS** | 2025-10-28 | Xidian University | Language model | GPT-2 Small, first 6 layers, LoRA r=4 | — | Port selection, beamforming |
| P042 | **CP-GPT** | 2025-11-01 | Tsinghua University | Architecture transfer | CP-GPT, 24-layer Transformer pre-trained on wireless data | 343 total | Channel prediction across time / frequency / antennas |
| P043 | **FM4Com** | 2025-11-07 | Zhejiang University | Language model | GPT-2 Medium | Base 355 | Scenario-adaptive communication policy optimization |
| P044 | **LLM-PASS** | 2025-11-12 | Huazhong University of Science and Technology | Language model | GPT-2, 12 layers, 768-dim; YOLOv11 vision front-end | — | Pinching-antenna beam training |
| P045 | **LMM-PS** | 2025-11-17 | Seoul National University | Multimodal model | ViT / BERT and others applicable; experiments use a 5-layer attention network | Hidden dimension 64, 5 attention blocks | Channel prediction, proactive scheduling |
| P046 | **LLM4feedback** | 2025-12-08 | Southeast University | Language model | GPT-2 | — | Massive MIMO CSI feedback |
| P047 | **IoX** | 2025-12-08 | The University of Hong Kong | LLM agent | DeepSeek-Reasoner, o4-mini, GPT-4, Qwen, etc. | Varies by base model; proprietary models not disclosed | Wireless environment recognition, expert-tool orchestration |
| P048 | **MLLM** | 2025-12-08 | Virginia Tech | Vision-language model | Llama-3.2-11B-Vision | Base 11,000; BEV connector trained | V2I cooperative spatial sensing, link-quality prediction |
| P049 | **AutoMAS** | 2025-12-08 | Tsinghua University | LLM agent | Qwen2.5-VL-72B-Instruct | Base 72,000 | Automatic selection of channel estimation algorithms |
| P050 | **LLM-RIMSA** | 2025-12-11 | Xi'an Jiaotong University | Language model | GPT-2, 6 layers | 84.78 total; 1.73 trainable | Joint control of metasurface antenna phases, channel estimation and precoding |
| P051 | **FAS-LLM** | 2025-12-22 | Imperial College London | Language model | LLaMA-3-1B | Base 1000; LoRA fine-tuning | Delay–Doppler-domain satellite channel prediction |
| P052 | **CSI-ALM** | 2025-12-23 | Zhejiang University | Language model | GPT-2 Small, first 6 layers; lightweight distilled student | Student model 0.34 | Semantics-aligned channel prediction with knowledge distillation |
| P053 | **LLM4AMC** | 2025-12-25 | Peking University | Language model | Qwen2.5-0.5B, 6 layers | 226.116 total; 0.513 trainable | SINR prediction, adaptive modulation and coding |
| P054 | **MaLAM4Com** | 2026 | Beijing Jiaotong University | LLM agent | — | — | Multi-agent collaborative downlink tasks (beam management, channel prediction) |
| P055 | **Aerial Agentic AI** | 2026 | Hunan University of Technology and Business | LLM agent | — | Base 7,000 | Agent orchestration for low-altitude networks |
| P056 | **FTAlign-LLM** | 2026-01-15 | University of Science and Technology of China | Language model | GPT-2 | — | Frequency–time aligned channel prediction |
| P057 | **LLM4FB** | 2026-01-20 | Beijing University of Posts and Telecommunications | Language model | GPT-2, truncated to 6 layers | 85.23 total; 0.97 trainable (CR=8) | One-sided CSI feedback and prediction for lightweight UEs |
| P058 | **LLM4SAGSIN** | 2026-02-16 | Imperial College London | Multimodal model | LLaMA-3 (1B) | Base 1000; <2 trainable for channel adaptation | Path / channel prediction, underwater semantic reconstruction |
| P059 | **LLM-GWO** | 2026-02-17 | Jinan University | LLM agent | GPT-4.0 | Proprietary, not disclosed | Grey wolf optimization; multi-objective ISAC optimization |
| P060 | **PC-LLM** | 2026-02-28 | Southeast University | Language model | BERT-Large, first 12 layers | Original base 340 (first 12 layers) | Wireless power control |
| P061 | **LLM (sensing-aided communication)** | 2026-03-02 | Dalian University of Technology | Multimodal model | LLM | — | Multi-task sensing-assisted communication |
| P062 | **Multi-Modal Intelligent Channel Mo** | 2026-03-11 | Shandong University | Multimodal model | — | — | Multimodal channel modeling (multipath parameter generation) |
| P063 | **Structure-Aware Multimodal LLM Fra…** | 2026-03-17 | Southeast University | Multimodal model | — | — | Near-field beam prediction |
| P064 | **BeamAgent** | 2026-03-19 | Xidian University | LLM agent | — | — | Joint site selection and precoding optimization |
| P065 | **MERLIN** | 2026-03-24 | Tsinghua University | Multimodal model | — | Base 4,000 | Multi-task electromagnetic signal understanding (modulation recognition, parameter estimation, interference recognition) |
| P066 | **RadioSim Agent** | 2026-04-01 | National University of Sciences and Technology, Pakistan | LLM agent | GPT-4o-mini | Proprietary, not disclosed | Interactive simulation, path-loss map analysis |
| P067 | **Multimodal Large Language Model En…** | 2026-04-10 | Beihang University | Multimodal model | — | Base 7,000 | HAP downlink beamforming (aided by pose prediction) |
| P068 | **LLM-enabled Antenna Partitioning a…** | 2026-04-11 | Queen Mary University of London | Language model | — | — | Joint antenna partitioning and beamforming optimization |
| P069 | **Graph-Enhanced LLM for SWAN-ISAC** | 2026-04-11 | Queen Mary University of London | Language model | — | — | SWAN-ISAC antenna deployment and beam optimization |
| P070 | **CNN-GPT2** | 2026-04-16 | Southeast University | Architecture transfer | CNN-GPT2; wireless masked pre-training | — | Near-field beam prediction |
| P071 | **MambaCSP** | 2026-04-23 | Technical University of Munich | Language model | Mamba2-130M (state-space language model) | Base 130 | TDD / FDD channel prediction |
| P072 | **CRS-LLM** | 2026-04-30 | Southeast University | Language model | GPT-2, first 6 layers | — | Cooperative beam prediction, handover-gated fusion |
| P073 | **LSMs** | 2026-05-11 | University of Nebraska–Lincoln | Architecture transfer | Gemma-2B, GPT-2, LLaMA-7B, Mistral-7B and Phi-1 architectures pre-trained on RF data | 170.47–402.97 (HD and regular variants combined, per architecture) | Spectrum activity prediction |
| P074 | **LLM4PG** | 2026-05-15 | Peking University | Language model | GPT-2, first 6 layers | 136.41 total; 83.64 trainable | Cross-scenario / band / altitude path-loss map generation |
| P075 | **MMSense** | 2026-05-24 | North Carolina State University | Vision-language model | LLaMA-architecture vision-language backbone | — | Human activity recognition, pose estimation, blockage prediction |
| P076 | **LLM-Viterbi** | 2026-06-01 | University of Sydney | Language model | ByT5-small, byte-level encoder–decoder | Base about 300 | Language-aided Viterbi decoding |
| P077 | **SecureISAC-LLM** | 2026-07-29 | Rocket Force University of Engineering | Language model | LLM | — | User association, secure beamforming |
| P078 | **LLM4SG** | 2026-07-30 | Peking University | Language model | GPT-2; task-guided LoRA | — | Cross-scenario / cross-band scatterer generation |
| P079 | **LLM (CSI prediction)** | 2026-09-01 | Ostwestfalen-Lippe University of Applied Sciences | Language model | LLM time-series predictor | — | CSI prediction with Doppler features |
| P080 | **LVM4CF** | 2026-09-08 | Southeast University | Vision model | LLaMA-based vision backbone | — | Offline codebook optimization and CSI feedback |
| P081 | **CoFi-CLM** | 2026-09-14 | Nanjing University | Architecture transfer | CoFi-CLM (self-built channel language model pre-trained on wireless data) | 5.678 / 31.448 total | Limited-bit CSI feedback and reconstruction |
| P082 | **LPC-FT** | 2026-09-23 | Peking University | Language model | LLaMA 3.2 | — | LoS/NLoS classification, multipath power / delay generation |
| P083 | **LLMBP-Lite** | 2026-09-28 | Aalto University | Language model | GPT-2, compressed to 4 layers | 71.2 total | Vision-aided beam prediction for vehicular networks |
| P084 | **ChannelLM** | 2026-10-01 | Beijing University of Posts and Telecommunications | Language model | GPT-2; environment visual features as input | — | Environment-generalized path-loss map and CSI prediction |
| P085 | **PLM-CSI** | 2026-10-02 | Southeast University | Language model | GPT-2, BERT, DistilGPT2, GPT-Neo; MoA fusion | 84 each for GPT-2 / BERT / GPT-Neo; 42 for DistilGPT2 (backbone) | CSI feedback, multi-model collaboration |
| P086 | **UniSF-LLM** | 2026-10-16 | Xidian University | Language model | LLM with a unified space–frequency adapter | — | Channel prediction with joint space–frequency adaptation |
| P087 | **LLM-AUG** | 2026-10-27 | North Carolina State University | LLM agent | Gemma3-27B; prompt generation augments code | Base 27,000 | Data augmentation for modulation and interference classification |
| P088 | **RF-Florence** | 2026-11-22 | The Chinese University of Hong Kong, Shenzhen | Vision-language model | Florence-2 (task-conditioned encoder–decoder, jointly fine-tuned on multiple tasks) | — | Full-scene RF detection, physical grounding, supplied-region identification |
| P089 | **RFGPT-S1** | 2026-12-09 | Khalifa University | Vision-language model | Qwen2.5-VL-3B (default) / LFM2.5-VL-1.6B; two-stage conversion + shared probabilistic decision head | 3750/1600 | Wireless technology recognition, wideband overlap detection, wideband modulation classification, WLAN user counting, NR information extraction |

---

## Abbreviations

| Abbreviation | Full name |
|---|---|
| 3GPP / TR | 3rd Generation Partnership Project / Technical Report |
| AoA / AoD | Angle of Arrival / Angle of Departure |
| BS | Base Station |
| CDL | Clustered Delay Line |
| CIR | Channel Impulse Response |
| CKM | Channel Knowledge Map |
| CSI | Channel State Information |
| DMRS | Demodulation Reference Signal |
| FAS | Fluid Antenna System |
| FDD / TDD | Frequency / Time Division Duplexing |
| GNSS / GPS | Global Navigation Satellite System / Global Positioning System |
| IQ | In-phase and Quadrature |
| LLR | Log-Likelihood Ratio |
| LoS / NLoS | Line-of-Sight / Non-Line-of-Sight |
| MCS | Modulation and Coding Scheme |
| MIMO | Multiple-Input Multiple-Output |
| mmWave | Millimeter Wave |
| MU-MIMO / SU-MIMO | Multi-User / Single-User MIMO |
| NR / LTE | New Radio / Long-Term Evolution |
| NTN | Non-Terrestrial Network |
| OFDM | Orthogonal Frequency Division Multiplexing |
| OTA | Over-the-Air |
| PRG | Precoding Resource Block Group |
| PUSCH | Physical Uplink Shared Channel |
| RF | Radio Frequency |
| RSRP / RSSI | Reference Signal Received Power / Received Signal Strength Indicator |
| RT | Ray Tracing |
| SNR | Signal-to-Noise Ratio |
| UL / DL | Uplink / Downlink |
| UMi | Urban Microcell |
| UWB | Ultra-Wideband |
| V2I / U2G | Vehicle-to-Infrastructure / UAV-to-Ground |
| Wi-Fi | IEEE 802.11 wireless local area network |
| MIMO-OFDM | Combination of MIMO and orthogonal frequency-division multiplexing |
| CNN | Convolutional Neural Network |
| CVX | Convex optimization modeling and solver toolbox (used here to generate optimization labels) |
| FFN | Feed-Forward Network |
| GNN | Graph Neural Network |
| GPT | Generative Pre-trained Transformer |
| JEPA | Joint-Embedding Predictive Architecture |
| LAM / SAM | Large / Small Artificial Intelligence Model |
| MAE | Masked Autoencoder |
| MHA | Multi-Head Attention |
| MoE | Mixture of Experts |
| OOD | Out-of-Distribution |
| PE | Positional Encoding |
| RoPE | Rotary Position Embedding |
| S-R MoE | Shared-Routed Mixture of Experts |
| SSM | State Space Model |
| SSTA | Sparse Spatio-Temporal Attention |
| STS | Spatial-Temporal-Spectral |
| U-Net | U-shaped encoder–decoder network |
| ViT | Vision Transformer |
| VQA | Visual Question Answering |
| DAS | Distributed Acoustic Sensing |
| HAR | Human Activity Recognition |
| LiDAR | Light Detection and Ranging |
| RGB | Red-Green-Blue |
| VNA | Vector Network Analyzer |
| K / M / B | Thousand / Million / Billion |
| GB / TB | Gigabyte / Terabyte |
| ISAC | Integrated Sensing and Communication |
| LLM | Large Language Model |
| LoRA | Low-Rank Adaptation |
| OTFS | Orthogonal Time Frequency Space |
| SINR | Signal-to-Interference-plus-Noise Ratio |
| UE | User Equipment |
| XL-MIMO | Extremely Large-Scale MIMO |
| UMa / RMa | Urban Macrocell / Rural Macrocell |
| LEO | Low Earth Orbit |
| MISO | Multiple-Input Single-Output |
| BEV / RSU | Bird's-Eye View / Roadside Unit |
| CoT | Chain-of-Thought |
| SFT / RL | Supervised Fine-Tuning / Reinforcement Learning |
| MCP | Model Context Protocol |
| MTI | Multi-Branch Tokenization Interface |
| FAFE | Frequency–Assistance Fusion Embedding |
| PINN | Physics-Informed Neural Network |
| WBMC | Wideband Modulation Classification |
| REM | Radio Environment Map |

---

## Table notes (statistical conventions)

| Item | Description |
|---|---|
| Publication date | For formally published papers, the online publication or issue date of the version of record is used. Conference records may use the conference date; preprints use the date on which the first arXiv version was posted. The basis and source link for every entry are given in the full bibliography. |
| Ordering | Tables are ordered by publication date, oldest first, matching the code order; the website defaults to newest first. Where the source gives only a month or a year, the month or year is shown and the first day of that month or year is used as the sort key; entries sharing a sort key keep their original order. |
| First-author institution | Taken from the first author in the byline; where the first author lists several affiliations, the one listed first is used and the remainder are recorded in the affiliation field of the data file. The institution is taken from the author block and affiliation footnotes on the first page, and cross-checked against the institutional e-mail domain. |
| Original codes | N001–N119 denote native wireless foundation models and P001–P089 adapted pre-trained models. The two groups are numbered independently, oldest first, starting at 001 with three-digit zero padding; the original code is kept in the orig_code field of the data file for cross-reference with existing tables and report PDFs. |
| PE with frame-structure priors | Indicates whether the positional encoding exploits the wireless frame structure, such as slots, subcarriers, or antenna layout. The text in parentheses after × gives the positional encoding actually used. |
| Heterogeneous CSI | Indicates whether the model can handle CSI inputs with different numbers of antennas, bandwidths, or subcarriers. ✓ = yes, × = no. |
| Pre-trained model category | Listed by model category: language, vision, vision-language, multimodal, and so on. LLM agents call models through prompting; architecture transfer means reusing a large-model architecture and pre-training it on wireless data. |
| Parameter count | Native wireless foundation models are reported in M (million); entries originally given in B are converted at 1 B = 1000 M; a slash separates different model sizes within one work. For adapted pre-trained models, backbone, total, and trainable parameter counts are distinguished. |
| Units and symbols | Parameter counts are given in M (million); sample sizes keep K = thousand, M = million, B = billion. “—” means not stated in the source or not applicable. |

---

## Inclusion notes

- **Scope**: AI foundation-model research for the radio access network (RAN), including channel estimation / prediction / feedback, beam management, positioning, spectrum sensing, resource allocation, receivers, and semantic and multimodal fusion.
- **Data sources**: Entry information is taken from the papers themselves and from publisher records; fields are normalised and released as [`data/models.json`](data/models.json), ready for citation or further processing.
- **Verification**: For every entry, the publication date and first-author institution are backed by a source link, using publisher records, OpenAlex DOI records, and institutional e-mail domains.
- **Deduplication**: Where a work exists as both a preprint and a version of record, or as both a conference and a journal paper, only the formally published version is kept, in the order journal > conference > arXiv. Two distinct papers on the same model (for example an IEEE Network letter and a JSAC paper) are kept as separate entries, with parameter counts and tasks checked against each paper; follow-up work with a different technical route (such as WiFo-2 or CSI-CLIP++) is likewise retained.
- **Codes**: N001–N119 are native wireless foundation models and P001–P089 adapted pre-trained models, numbered independently in each group. Codes follow **publication date, oldest first**, starting at 001 with three-digit zero padding (N001, P001, …); dates known only to the month or year are sorted by the first day of that month or year, and entries sharing a sort key keep their original order. Original codes are preserved in the `orig_code` field for cross-reference with existing tables and report PDFs.
- **Units**: Parameter counts are converted to **M (million)**; entries given in B are converted at 1 B = 1000 M (for example 2.4 B → 2400 M), and the unit is not repeated in the tables.
- **Missing values**: Fields not disclosed in the source are shown as “—” and are not estimated; disclosed parameter counts enter the scale statistics and figures at their stated values, and all figures follow the abstracts, tables, and experimental sections of the original papers.

## Contributing

The repository is a static site: the data source is [`data/models.json`](data/models.json) and rendering lives in [`assets/app.js`](assets/app.js).

```bash
# 1. (optional) rebuild the structured data from the original spreadsheet (source file required)
python tools/build_data.py source.xlsx   # spreadsheet → data/models.json

# 2. rebuild the front-end data and both READMEs from the structured data
python tools/build_site.py               # data/models.json → assets/data.js + README.md + README.en.md
```

The minimal path for adding or revising an entry: edit the corresponding object in `data/models.json` and run step 2; if you also updated the spreadsheet, run both steps.

## Citation

If this index is useful for your research or standardisation work, please cite:

```bibtex
@misc{cfm2026index,
  title  = {Wireless Foundation Models: An Index of Native
            Models and Adapted Large Models},
  author = {Mo, Jianhua and {SJTU Wireless AI Lab}},
  year   = {2026},
  note   = {An index of native wireless foundation models
            and adapted large models for wireless access networks},
  url    = {https://github.com/SJTU-WirelessAI-Lab/Communication-Foundation-Models}
}
```

## License

This repository uses a **split license** for data and code:

| Scope | Files | License |
|---|---|---|
| Data and documentation | `data/models.json`, `data/i18n/*.json`, `assets/data.js`, `README.md`, `README.en.md` and the tables therein | [CC BY 4.0](LICENSE) |
| Site code | `index.html`, `assets/app.js`, `assets/style.css`, `tools/*.py` | [MIT](LICENSE-CODE) |

**CC BY 4.0** permits copying, redistribution, and adaptation, including for commercial purposes, provided that you give **attribution** (author, source link, and license link) and **indicate whether changes were made**. Suggested form:

> Data source: Jianhua Mo, SJTU Wireless AI Lab, *Wireless Foundation Models: An Index of Native Models and Adapted Large Models* (2026), https://github.com/SJTU-WirelessAI-Lab/Communication-Foundation-Models , licensed under CC BY 4.0.

**MIT** permits free use, modification, and redistribution of the site code provided the copyright and license notices are retained.

> Note: factual content such as paper titles, authors, and publication details remains the property of the respective authors and publishers; this license covers only the data structure, field values, and descriptive text compiled in this repository. The original summary spreadsheet is not covered and is not distributed here.

---

© 2026 SJTU-WirelessAI-Lab · Maintainer: Jianhua Mo (School of Integrated Circuits, Shanghai Jiao Tong University) · Data current as of 2026-12
