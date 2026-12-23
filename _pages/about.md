---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<span class='anchor' id='about-me'></span>

Hi! I am Xiangkai Ma (马向恺). I'm currently a Ph.D. student at <a href="https://www.nju.edu.cn/en/">Nanjing University of China</a> since September 2024, a member of <a href="https://keysoftlab.nju.edu.cn/main.psp">State Key Laboratory for Novel Software Technology@NJU</a>, supervised by Professor <a href="https://cs.nju.edu.cn/lwz/index.htm">Wenzhong Li (李文中)</a> and <a href="https://cs.nju.edu.cn/58/1e/c2639a153630/page.htm">Sanglu Lu (陆桑璐)</a>. I received B.S. degree (Highest Honor) in Mathematics-Physics Fundamental Science from <a href="https://www.yingcai.uestc.edu.cn/xygk/xyjj.htm">Yingcai Honors College</a> at <a href="https://en.uestc.edu.cn/">University of Electronic Science and Technology of China</a> in 2022.

Over the past period of time (2022-2024), I focus on problems in time series analysis, where beautiful theory and practical methodology meet. My research focus in the field of time series analysis can be categorized into the following three directions:

- *Traditional time series analysis based on spectral disentanglement and multi-periodic pattern modeling, as **TS3Net** [2023] and **Pets** [2025];*
- *Fusion across multiple time series domains and cross-domain generalization, as **WQ4TS** [2024] and **TimeControl** [2024];*
- *Zero-shot time series forecasting and classification leveraging pre-trained vision models, as **TimeArtist** [2025].*

My current research focuses on embodied intelligence, including Vision-Language-Action (VLA) models, World Action Models (WAMs), and long-horizon embodied agents:

- *Unifying visual perception and action control through an implicit visual chain-of-thought, as **VITA** [2025].*
- *Bridging world-action modeling and latent motion semantics through Motion Chain-of-Thought, as **PILOT** [2026].*
- *Learning from demonstration context while tracking execution progress for long-horizon manipulation, as **RoboDemo** [2026].*

I recently completed a Research Internship at <a href="https://research.joyai.com/">Joy Future Academy, JD</a>, Shenzhen (Mar. 2026–Nov. 2026), where I contributed to the development of the JoyRA 0.5 embodied foundation model and explored end-to-end policy architectures.

My future research interests include in-context learning and embodied foundation models. Building on our explorations in RoboDemo, I hope to extend ICL from end-to-end policies to the broader robot-use-agent setting. I am seeking further internship opportunities; if my research interests align with yours, please feel free to contact me at **xiangkai.ma@smail.nju.edu.cn**.

<span class="anchor" id="research-overview"></span>

# Research Overview

<div class="research-loop" data-active-stage="policy">
  <div class="research-intro">
    <p class="research-lead">My work asks how robot policies can carry useful context forward: from physical dynamics, to demonstration intent, to their own interaction history. This progression has led me through three connected directions.</p>
    <div class="research-stage-copy">
      <section><h2><span>01</span> Latent actions in policies</h2><p><a href="https://xiang-kai.github.io/vita-cvpr26.github.io/">VITA</a> aligns visual dynamics and robot actions in a shared latent codebook, using future-frame and action decoding to learn motion-aware representations. <a href="https://xiang-kai.github.io/pilot/">PILOT</a> then uses future-state supervision to learn Motion-CoT tokens, separating high-level state transitions from fine-grained trajectory generation in WAMs.</p></section>
      <section><h2><span>02</span> In-context policy learning</h2><p><a href="https://robodemo-2027.github.io/">RoboDemo</a> brings demonstration context into long-horizon control. A reference video supplies persistent procedural intent, while online observations, robot states, and executed actions track actual progress. Separate test-time memories help the policy adapt when execution diverges from the demonstration.</p></section>
      <section><h2><span>03</span> Toward robot-use agents</h2><p>Next, I hope to extend ICL beyond end-to-end policies to robot-use agents. I want to explore how agents can learn task-specific strategies from context, evaluate their outcomes, and improve subsequent decisions through recursive self-improvement (RSI).</p></section>
    </div>
    <div class="research-controls" hidden><button type="button" class="research-play" aria-pressed="false">▶ Play the loop</button><button type="button" class="research-next">Next stage →</button></div>
  </div>
  <div class="research-map" role="group" aria-label="Explore three connected research stages">
    <svg class="research-connections" viewBox="0 0 760 570" style="fill:none" aria-hidden="true" focusable="false">
      <defs><marker id="research-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="9" markerHeight="9" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" /></marker></defs>
      <circle class="research-track" cx="380" cy="295" r="190" />
      <path class="research-edge research-edge-policy" d="M 199.299 353.713 A 190 190 0 0 1 340.497 109.152" marker-end="url(#research-arrow)" />
      <path class="research-edge research-edge-icl" d="M 419.503 109.152 A 190 190 0 0 1 560.701 353.713" marker-end="url(#research-arrow)" />
      <path class="research-edge research-edge-agent" d="M 521.198 422.135 A 190 190 0 0 1 238.802 422.135" marker-end="url(#research-arrow)" />
    </svg>
    <button type="button" class="research-node research-node-policy is-active" data-research-stage="policy" aria-pressed="true" aria-controls="research-detail-policy"><span class="research-node-icon" aria-hidden="true"><svg viewBox="0 0 32 32"><rect x="3" y="7" width="10" height="9" rx="2"/><rect x="19" y="16" width="10" height="9" rx="2"/><path d="M12 11c6-1 8 2 9 6M21 17l-3-2m3 2-1-4M20 22c-6 2-8-2-9-6M11 16l3 2m-3-2 1 4"/></svg></span><span class="research-node-number">01</span><strong>Latent actions</strong><small>VITA · PILOT</small></button>
    <button type="button" class="research-node research-node-icl" data-research-stage="icl" aria-pressed="false" aria-controls="research-detail-icl"><span class="research-node-icon" aria-hidden="true"><svg viewBox="0 0 32 32"><rect x="3" y="6" width="11" height="15" rx="2"/><path d="m7 11 4 2.5-4 2.5zM18 8h11M18 13h8M18 18h11M8 26h17m-3-3 3 3-3 3"/></svg></span><span class="research-node-number">02</span><strong>Policy ICL</strong><small>RoboDemo</small></button>
    <button type="button" class="research-node research-node-agent" data-research-stage="agent" aria-pressed="false" aria-controls="research-detail-agent"><span class="research-node-icon" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M4 27h24M8 27v-6l8-5-3-7M13 9l5-4 5 4-3 5M16 16l6 3 4-5M23 19l-2 5M23 19l4 2"/><circle cx="13" cy="9" r="2"/><circle cx="16" cy="16" r="2"/><path d="M25 6a8 8 0 0 1 3 7M28 13l-3-2m3 2 2-3"/></svg></span><span class="research-node-number">03</span><strong>Robot-use agents</strong><small>ICL + RSI · Future</small></button>
    <div class="research-details">
      <article id="research-detail-policy" data-stage-panel="policy"><h2>Latent actions in policies</h2><p>Explore transferring latent-action models into end-to-end policies, including VLA and WAM approaches.</p><p><a href="https://xiang-kai.github.io/vita-cvpr26.github.io/">VITA</a> · <a href="https://xiang-kai.github.io/pilot/">PILOT</a></p></article>
      <article id="research-detail-icl" data-stage-panel="icl" hidden><h2>ICL in policies</h2><p>Explore in-context learning from demonstrations in end-to-end policies for long-horizon manipulation.</p><p><a href="https://robodemo-2027.github.io/">RoboDemo</a></p></article>
      <article id="research-detail-agent" data-stage-panel="agent" hidden><h2>ICL + RSI in agents</h2><p>Explore how in-context learning and recursive self-improvement can support robot-use agents.</p><p>Future research direction</p></article>
    </div>
  </div>
  <span class="research-status" role="status" aria-live="polite"></span>
</div>

<span class="anchor" id="-educations"></span>

# Education

<ol class="experience-timeline" aria-label="Education timeline">
  <li class="experience-item">
    <div class="experience-date"><time datetime="2024-09">Sep. 2024</time> &ndash; Present</div>
    <div class="experience-content">
      <div class="experience-heading experience-heading--school">
        <div>
          <h2><a href="https://www.nju.edu.cn/en/">Nanjing University</a></h2>
          <p class="experience-department"><a href="https://cs.nju.edu.cn/">School of Computer Science</a></p>
        </div>
        <div class="experience-logos">
          <img src="images/institutions/nju-emblem.png" alt="Nanjing University emblem" width="84" height="113" loading="lazy">
          <img src="images/institutions/nju-cs.svg" alt="Nanjing University School of Computer Science emblem" loading="lazy">
        </div>
      </div>
      <p class="experience-degree">Ph.D. in Computer Science</p>
    </div>
  </li>
  <li class="experience-item">
    <div class="experience-date"><time datetime="2022-09">Sep. 2022</time> &ndash; <time datetime="2024-06">Jun. 2024</time></div>
    <div class="experience-content">
      <div class="experience-heading experience-heading--school">
        <div>
          <h2><a href="https://www.nju.edu.cn/en/">Nanjing University</a></h2>
          <p class="experience-department"><a href="https://cs.nju.edu.cn/">Department of Computer Science and Technology</a></p>
        </div>
        <div class="experience-logos">
          <img src="images/institutions/nju-emblem.png" alt="Nanjing University emblem" width="84" height="113" loading="lazy">
          <img src="images/institutions/nju-cs.svg" alt="Nanjing University School of Computer Science emblem" loading="lazy">
        </div>
      </div>
      <p class="experience-degree">Graduate Studies in Computer Science and Technology</p>
      <p class="experience-note">Selected for the integrated master's-to-Ph.D. program.</p>
    </div>
  </li>
  <li class="experience-item">
    <div class="experience-date"><time datetime="2018-09">Sep. 2018</time> &ndash; <time datetime="2022-06">Jun. 2022</time></div>
    <div class="experience-content">
      <div class="experience-heading experience-heading--school">
        <div>
          <h2><a href="https://en.uestc.edu.cn/">University of Electronic Science and Technology of China</a></h2>
          <p class="experience-department"><a href="https://www.yingcai.uestc.edu.cn/">Yingcai Honors College</a></p>
        </div>
        <div class="experience-logos experience-logos--uestc">
          <img src="images/institutions/uestc-emblem.png" alt="University of Electronic Science and Technology of China emblem" width="66" height="66" loading="lazy">
          <img src="images/institutions/yingcai-emblem.png" alt="Yingcai Honors College eagle emblem" class="institution-logo--yingcai" width="293" height="195" loading="lazy">
        </div>
      </div>
      <p class="experience-degree">B.S. in Mathematics-Physics Fundamental Science <strong>(with the highest honors)</strong></p>
    </div>
  </li>
</ol>

<span class="anchor" id="-internships"></span>

# Internship

<ol class="experience-timeline experience-timeline--internship" aria-label="Internship timeline">
  <li class="experience-item">
    <div class="experience-date"><time datetime="2026-03">Mar. 2026</time> &ndash; <time datetime="2026-11">Nov. 2026</time></div>
    <div class="experience-content">
      <div class="experience-heading">
        <div>
          <h2>Research Intern</h2>
          <p class="experience-department"><a href="https://research.joyai.com/">Joy Future Academy, JD</a>, Shenzhen</p>
        </div>
        <div class="experience-logos"><img src="images/institutions/jd.png" alt="JD logo" class="institution-wordmark institution-wordmark--jd" loading="lazy"></div>
      </div>
      <p class="experience-description">Contributed to the development of the JoyRA 0.5 embodied foundation model (<a href="https://joyai-ra-05.github.io/">project website</a>), and conducted architectural exploration and preliminary research on end-to-end policies.</p>
    </div>
  </li>
</ol>

# 🔥 News
- *2027.12*: &nbsp;🎉🎉 Our 3 papers have been accepted by International Conference on Learning Representations (ICLR27).
- *2027.12*: &nbsp;🎉🎉 Our 1 paper has been accepted by AAAI Conference on Artificial Intelligence (AAAI27).
- *2026.11*: &nbsp;🎉🎉 Our paper RoboDemo is now available, with the code and weights openly released ([project website](https://robodemo-2027.github.io/)).
- *2026.07*: &nbsp;🎉🎉 Our paper PILOT is now available, with the code and weights openly released ([project website](https://xiang-kai.github.io/pilot/)).
- *2026.06*: &nbsp;🎉🎉 Our paper has been accepted by ACM Multimedia 2026 (MM 2026).
- *2026.02*: &nbsp;🎉🎉 Our paper has been accepted by IEEE Conference on Computer Vision and Pattern Recognition (CVPR26). 
- *2026.01*: &nbsp;🎉🎉 Our paper has been accepted by ACM Transactions on Knowledge Discovery from Data (TKDD). 
- *2025.12*: &nbsp;🎉🎉 Our paper has been accepted by IEEE International Conference on Computer Communications (INFOCOM26). 
- *2024.08*: &nbsp;🎉🎉 Our paper has been accepted by ACM Transactions on Knowledge Discovery from Data (TKDD).
- *2024.02*: &nbsp;🎉🎉 Our paper has been accepted by 40st IEEE International Conference on Data Engineering (ICDE24). 

# 📝 Publications 

<!-- %%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%% RoboDemo -->

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">Under Review</div><a href="images/robodemo-framework.svg" aria-label="View RoboDemo Figure 2 at full size" style="display:block"><img src="images/robodemo-framework.png" alt="RoboDemo Figure 2: demonstration-intent and interaction-progress memories with Dual-Cascaded Test-Time Training." width="100%" loading="lazy"></a></div></div>
<div class='paper-box-text' markdown="1">

RoboDemo: Reconciling Demonstration Intent and Execution Progress for Long-Horizon Manipulation

**Xiangkai Ma**, Zhihao Yuan, Linbo Zhai, Xinyi Wang, Junjie Wang, Sheng Xu, Guiliang Liu, Han Zhang, Chuyi Chen, Jifeng Gao, Wenzhong Li

[**Paper**](files/robodemo.pdf) |
[**arXiv**](https://arxiv.org/abs/2611.32256) |
[**Demo & Website**](https://robodemo-2027.github.io/) |
[**Project & Code**](https://github.com/robodemo-2027/RoboDemo) |
[**Model Weights**](https://huggingface.co/collections/mxk1998/robodemo-6afc7693656d0965ce5466bc) |
[**Release & Guides**](https://robodemo-2027.github.io/#resources)
</div>
</div>

<!-- %%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%% PILOT -->

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">ICLR 2027(ccfa)</div><a href="images/pilot-framework.svg" aria-label="View PILOT Figure 3 at full size" style="display:block"><img src="images/pilot-framework.png" alt="PILOT Figure 3: world-model and action-perceiver branches with Representational Deduction and a Causal Dynamics Engine." width="100%" loading="lazy"></a></div></div>
<div class='paper-box-text' markdown="1">

Motion Chain of Thought: Disentangling Motion Semantics from Visual Appearance for Robotic Manipulation

**Xiangkai Ma**, Xinyi Wang, Junjie Wang, Sheng Xu, Mingyang Li, Yue Ma, Han Zhang, Yuzheng Zhuang, Wenzhong Li, Zhihao Yuan

[**Paper**](files/pilot.pdf) |
[**arXiv**](https://arxiv.org/abs/2611.32241) |
[**Demo & Website**](https://xiang-kai.github.io/pilot/) |
[**Project & Code**](https://github.com/Xiang-Kai/pilot-code) |
[**Model Weights**](https://huggingface.co/mxk1998/WM4A) |
[**Release & Guides**](https://xiang-kai.github.io/pilot/#resources)
</div>
</div>

<!-- %%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%% learning-to-recover -->

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">ICLR 2027(ccfa)</div><a href="images/learning-to-recover-framework.png" aria-label="View learning-to-recover Figure 2 at full size" style="display:block"><img src="images/learning-to-recover-framework.png" alt="Learning to Recover: Iteratively Internalizing Agent Corrections into VLAs for Robotic Manipulation: framework overview (Figure 2)." width="100%" loading="lazy"></a></div></div>
<div class='paper-box-text' markdown="1">

Learning to Recover: Iteratively Internalizing Agent Corrections into VLAs for Robotic Manipulation

Junjie Wang, Zhihao Yuan, Sheng Xu, **Xiangkai Ma**, Yue Ma, Yunhan Tang, Yueru Luo, Ao Li, Guiliang Liu, Xu Yan, Zhen Li

</div>
</div>

<!-- %%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%% sela-ttt -->

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">ICLR 2027(ccfa)</div><a href="images/sela-ttt-framework.png" aria-label="View sela-ttt Figure 2 at full size" style="display:block"><img src="images/sela-ttt-framework.png" alt="SELA-TTT: Semantically Modulated Test-Time Training for Vision-Language-Action Models: framework overview (Figure 2)." width="100%" loading="lazy"></a></div></div>
<div class='paper-box-text' markdown="1">

SELA-TTT: Semantically Modulated Test-Time Training for Vision-Language-Action Models

Runyi Zhao, Sheng Xu, Shaoyang Wang, **Xiangkai Ma**, Enda Xiang, Guiliang Liu

</div>
</div>

<!-- %%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%% follow-your-sticker -->

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">AAAI 2027(ccfa)</div><a href="images/follow-your-sticker-framework.png" aria-label="View follow-your-sticker Figure 2 at full size" style="display:block"><img src="images/follow-your-sticker-framework.png" alt="Follow-Your-Sticker: Personal Object Binding for Fine-Grained VLA Manipulation via Closed-Loop Visual Prompting: framework overview (Figure 2)." width="100%" loading="lazy"></a></div></div>
<div class='paper-box-text' markdown="1">

Follow-Your-Sticker: Personal Object Binding for Fine-Grained VLA Manipulation via Closed-Loop Visual Prompting

Kai Sun, Yue Ma, Bonan Li, Jiatao Chen, Zexuan Yan, **Xiangkai Ma**, Yingqing He, Hongyu Liu, Qifeng Chen

</div>
</div>

<!-- %%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%% JoyRA 0.5 -->

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">Tech Report</div><a href="images/joyra05-framework.png" aria-label="View JoyRA 0.5 framework figure at full size" style="display:block"><img src="images/joyra05-framework.png" alt="JoyRA 0.5 framework showing the JoyAI-RA architecture." width="100%" loading="lazy"></a></div></div>
<div class='paper-box-text' markdown="1">

JoyAI-RA 0.5: Scaling Robot Manipulation Learning via Dual Action Alignment

JoyAI-RA Team

[**Project & Website**](https://joyai-ra-05.github.io/)
</div>
</div>

<!-- %%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%% VITA -->

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">CVPR 2026 (ccf-a)</div><img src='images/vita.PNG' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

Unifying Perception and Action: A Hybrid-Modality Pipeline with Implicit Visual Chain-of-Thought for Robotic Action Generation

**Xiangkai Ma**, Lekai Xing, Han Zhang, Wenzhong Li, Sanglu Lu

Conference: [**2026 IEEE/CVF Computer Vision and Pattern Recognition Conference**](https://openaccess.thecvf.com/content/CVPR2026/papers/Ma_Unifying_Perception_and_Action_A_Hybrid-Modality_Pipeline_with_Implicit_Visual_CVPR_2026_paper.pdf)

[**Paper**](https://arxiv.org/pdf/2511.19859) |
[**arXiv**](https://arxiv.org/abs/2511.19859) |
[**Demo & Website**](https://xiang-kai.github.io/vita-cvpr26.github.io/) |
[**Project & Code**](https://github.com/Xiang-Kai/VITA)
</div>
</div>

<!-- %%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%% TimesBook -->

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">MM 2026 (ccf-a)</div><a href="images/timesbook-framework.svg" aria-label="View TimesBook Figure 2 at full size" style="display:block"><img src="images/timesbook-framework.png" alt="TimesBook Figure 2: cross-modal alignment, masked variate composer, multimodal codebook, and fusion classifier." width="100%" loading="lazy"></a></div></div>
<div class='paper-box-text' markdown="1">

TimesBook: Cross-Modal Visual Augmentation for Few-Shot Multivariate Time Series Classification

Junjie Wang, **Xiangkai Ma**, Mingkai Lin, Haoming Li, Sanglu Lu, Wenzhong Li

Conference: **2026 ACM Multimedia**

[**Paper**](files/timesbook-mm2026.pdf)
</div>
</div>

<!-- %%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%% Demus -->

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">INFOCOM 2026 (ccf-a)</div><img src='images/demus.PNG' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

DeMus: Large Multimodal Model Serving at the Edge with Diffusion-Based Scheduling

Han Zhang, **Xiangkai Ma**, Tiantian Wang, Mingkai Lin, Wenzhong Li

Conference: [**2026 IEEE Conference on Computer Communications**](https://ieeexplore.ieee.org/document/11571478)

[**Paper**](files/demus-infocom2026.pdf)
</div>
</div>

<!-- %%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%% TimeArtist -->

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">Under Review</div><img src='images/timeartist.PNG' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

Temporal-Visual Semantic Alignment: A Unified Architecture for Transferring Spatial Priors from Vision Models to Zero-Shot Temporal Tasks

**Xiangkai Ma**, Han Zhang, Wenzhong Li, Sanglu Lu

[**Paper**](https://arxiv.org/pdf/2511.19856) |
[**arXiv**](https://arxiv.org/abs/2511.19856) 
</div>
</div>

<!-- %%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%% WQ4TS -->

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">TKDD (ccf-b)</div><img src='images/wq4ts.PNG' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

A Wave is Worth 100 Words: Investigating Cross-Domain Transferability in Time Series

**Xiangkai Ma**, Xiaobin Hong, Wenzhong Li, Sanglu Lu

Journal: [**ACM Transactions on Knowledge Discovery from Data**](https://dl.acm.org/journal/tkdd)

[**Paper**](https://arxiv.org/pdf/2412.00772) |
[**arXiv**](https://arxiv.org/abs/2412.00772) |
[**Project & Code**](https://github.com/Xiang-Kai/WQ4TS)
</div>
</div>

<!-- %%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%% Pets -->

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">Under Review</div><img src='images/pets.PNG' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

Energy-Aware Pattern Disentanglement: A Generalizable Pattern Assisted Architecture for Multi-task Time Series Analysis

**Xiangkai Ma**, Xiaobin Hong, Wenzhong Li, Sanglu Lu

[**Paper**](https://arxiv.org/pdf/2504.14209) |
[**arXiv**](https://arxiv.org/abs/2504.14209) |
[**Project & Code**](https://github.com/Xiang-Kai/Pets) 
</div>
</div>

<!-- %%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%% TimeControl -->

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">Under Review</div><img src='images/timecontrol.PNG' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

Domain Fusion Controllable Generalization for Cross-Domain Time Series Forecasting from Multi-Domain Integrated Distribution

**Xiangkai Ma**, Xiaobin Hong, Mingkai Lin, Han Zhang, Wenzhong Li, Sanglu Lu

[**Paper**](https://arxiv.org/pdf/2412.03068) |
[**arXiv**](https://arxiv.org/abs/2412.03068) |
[**Project & Code**](https://github.com/Xiang-Kai/TimeControl)
</div>
</div>

<!-- %%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%% TS3Net -->

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">ICDE 2024 (ccf-a)</div><img src='images/ts3net.PNG' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

TS3Net: Triple Decomposition with Spectrum Gradient for Long-Term Time Series Analysis

**Xiangkai Ma**, Xiaobin Hong, Wenzhong Li, Sanglu Lu

Conference: [**2024 IEEE 40th International Conference on Data Engineering**](https://ieeexplore.ieee.org/xpl/conhome/1000178/all-proceedings) 

[**Paper**](https://ieeexplore.ieee.org/document/10597845) |
[**Project & Code**](https://github.com/Xiang-Kai/TS3Net)
</div>
</div>

# 🎖 Honors and Awards
- *2026* **China Scholarship Council (CSC) State Scholarship Fund**.  
  Visiting PhD in Nanyang Technological University of Singapore; 12 months; RMB 132,000.
- *2026* **Jiangsu Graduate Research & Practice Innovation Program**.  
  Project: Unified Multimodal Perception and Action for Robotic Manipulation; 12 months; RMB 15,000.
- *2025* Academic Scholarship in NJU.
- *2024* Scholarship for Outstanding Graduate Students in NJU.
- *2023* Postgraduate Scholarship in NJU.
- *2022* Honors Bachelor's Degree in UESTC.

# 📞 Services
- *Conference Reviewer*: AAAI 2026, ICLR 2026, AAAI 2027, ICLR 2027, CVPR 2027, ICML 2027.
- *Journal Reviewer*: ACM Transactions on Knowledge Discovery from Data (ACM TKDD), IEEE Transactions on Knowledge and Data Engineering (IEEE TKDE).
- *Teaching Assistant*: Jiangsu Province Graduate Summer School (2024, 2025).
