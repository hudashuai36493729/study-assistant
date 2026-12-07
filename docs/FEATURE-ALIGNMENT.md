# 学习助手（Study Assistant）功能清单

> 本清单记录学习助手的全部功能、实现位置与品牌化改动，作为功能回归与验收的依据。

## 设计说明

- **功能完整**：全部学习功能代码保留，仅做品牌名 / UI 视觉翻新。
- **UI 重做**：设计令牌（`src/styles/design-tokens.css`）、logo、侧边栏 / 启动页品牌区、窗口标题、安装包名全部采用品牌「学习助手 / Study Assistant」。
- **技术标识**：`study-assistant`、`studyassistant`、`STUDYASSISTANT_*`（数据目录、存储键、环境变量、进程分区、自定义事件、UA 头等）。
- **数据目录**：用户数据目录 `~\.study-assistant`。

## 功能明细

| # | 功能 | 实现位置（src/…） | 状态 |
|---|------|------------------|------|
| 1 | 学习规划（项目树/叶子项目/里程碑/周预算/联网补充降级） | `services/planGenerationRunner.ts`、`planProjectState.ts`、`planMilestoneState.ts`、`planAdjustmentService.ts`、`planConditionService.ts`、`planCompletion.ts`、`planResearch.ts`、`publishedPlanEditor.ts`、`planPortfolioEditor.ts`、`learningProjectQueue.ts`、`learningCapacity.ts`、`learningCompletion.ts`、`newPlanStructureDates.ts`、`workflows/planGenerationPrompt.ts` | 保留 |
| 2 | 个性化教材生成（章节/来源/绑定资料/RAG） | `workflows/textbookPrompt.ts`、`textbookPromptV2.ts`、`textbookPromptDisclosure.ts`、`textbookPromptLoader.ts`、`textbookReviewPrompt.ts`、`services/textbookReferenceRag.ts`、`docs/personalized-textbook-phase-*.md`（零~四阶段） | 保留 |
| 3 | 简测卡片（概念/判断/推理题型） | `services/knowledgeExtractionService.ts`、`knowledgePointSelector.ts`、`conceptBatchService.ts`、`conceptBatchRuntime.ts`、`conceptFillService.ts`、`conceptAugmentation.ts`、`public/quick-check-preview.html` | 保留 |
| 4 | 个人认知 RAG + 图谱（认知块/关系/确认卡写入） | `services/knowledgeRagClient.ts`、`documentRagClient.ts`、`ragService.ts`、`embeddingService.ts`、`knowledgeGraphModel.ts`、`documentGraph*.ts`、`wikiKnowledge.ts`、`knowledgeLifecycle.ts`、`knowledgeMaintenance.ts`、`workflows/documentGraph*.ts` | 保留 |
| 5 | Agent（多标签/工具调用/预算/状态） | `services/aiService.ts`、`llmService.ts`、`llmStreamService.ts`、`llmModelSelection.ts`、`llmProviderSelection.ts`、`llmOutputBudget.ts`、`llmThinkingPolicy.ts`、`workflows/agentPrompt.ts`、`components/AgentOrb.tsx` | 保留（品牌句改「学习助手」） |
| 6 | 笔记（[[双链]]、富文本、公式、mermaid） | `services/markdownWikiLinks.ts`、`markdownAutoLink.ts`、`markdownMdxCompatibility.ts`、`noteCreation.ts`、`noteSaveBaseline.ts`、`noteSaveRecovery.ts`、`noteRename.ts`、`noteSearch.ts`、`noteResolver.ts`、`noteMetadata*.ts`、`vaultFsService.ts`、`components/NoteEditor*` | 保留 |
| 7 | 心流学习（专注/白噪音/定时/复述/本地语音转文字） | `services/flowStorage.ts`、`flowResourceScope.ts`、`speechRecognition.ts`、`sttClient.ts`、`sttHotwords.ts`、`components/FlowShadowWorkbench.tsx`、`FlowResultView.tsx`、`backgroundnoise/` | 保留 |
| 8 | 复盘分析（论证结构/苏格拉底） | `services/reviewPrompt.ts`、`reviewAssessment.ts`、`reviewDraft.ts`、`reviewEvidence.ts`、`reviewIntent.ts`、`reviewReferenceRubric.ts`、`reviewTutorContext.ts`、`documentArgumentV5*.ts`、`components/ArgumentEditorFrame.tsx`、`argument-editor.html` | 保留 |
| 9 | 间隔复习与画像（艾宾浩斯/掌握度/11 维画像） | `services/reviewScheduler.ts`、`masteryReadModel.ts`、`knowledgeScoringService.ts`、`knowledgePracticeTime.ts`、`workflows/knowledgeMasteryPrompt.ts`、`services/userStateService.ts`、`electronUserState.ts` | 保留 |
| 10 | STORM 式研究（联网证据→多视角→矛盾图谱→简报→模拟评审） | `services/stormResearch.ts`、`stormService.ts`、`stormNoteWrite.ts`、`webEvidenceKind.ts`、`workflows/stormPrompt.ts` | 保留 |
| 11 | 场景模拟（S2 插件 ZIP + H5P 沙箱） | `workflows/scenePrompt.ts`、`sceneComputePrompt.ts`、`sceneGeneralPrompt.ts`、`src/interaction-packs/`、`src/electron/h5pPlayerPage.ts`、`docs/s2-*.md`、`docs/scene-*.md` | 保留 |
| 12 | 社区共享（配对/资源/知识库） | `apps/community-api/`、`apps/community-web/`、`packages/community-contracts/`、`src/electron/communityHost.ts` | 保留（显示名改「学习助手」） |
| 13 | 学习资源统筹工作台 | `services/resource*.ts`、`localResource.ts`、`resourceDownloads.ts`、`src/electron/resourceBrowser.ts`、`resource-workbench.html` | 保留（标题改「学习助手 · 学习资源统筹工作台」） |

## 品牌化改动清单（UI 视觉重做）

- **logo**：原「世界树 + 墨绿」→ 新「书 + 新芽」（黛蓝 `#2B5480`）。资产：`public/studyassistant-mark.svg|png`、`src/assets/studyassistant-mark.png`（CSS mask 字形）、`build/icon.ico|png`、`docs/assets/studyassistant-readme.svg`、`design/studyassistant-world-tree-selected.png`。
- **配色**：`src/styles/design-tokens.css` 浅色/深色主题全部重映射为黛蓝纸色体系（主色 `--ln-accent: #2b5480`）；`src/index.css` 的 `@theme` 蓝紫 ramp 重映射为新主色。
- **品牌文案**：侧边栏「学习助手 · Study Assistant」+ 口号「日拱一卒 / 知识在复习中生根」；窗口标题「学习助手 · 个人认知」；安装包名「学习助手-Setup-x.y.z.exe」；各 html `<title>` 与 `lang`。
- **产品标识**：`package.json` name=`study-assistant`、version=`1.0.0`；`electron-builder.yml` appId=`com.studyassistant.app`、productName=`学习助手`、win.executableName=`StudyAssistant`、icon=`build/icon.ico`。

## 验收口径

- 功能回归：以上 13 项能力逐项可运行，无删减、无降级。
- 品牌一致性：全库无 `loginote`/`logi-note` 残留（技术标识已全部替换为 studyassistant/study-assistant）；所有用户可见文案为中文「学习助手」。
- 构建：`npm run build`（前端）、`npm run build:electron`（主进程）、`npm run lint`（tsc 全量类型检查）均通过；`npm run electron` 可启动；`npm run dist` 可打安装包。

## 新增功能：B站视频/文章链接 → 学习计划

> 自研「视频学习工具」（D:\视频学习工具，Python「video-notes」）负责内容解析，学习助手负责生成学习计划，两者通过本地 HTTP（127.0.0.1:8765，FastAPI）桥接。

### 学习助手侧（本仓库）

| 文件 | 说明 |
|------|------|
| `src/electron/videoNotesBridge.ts` | 主进程桥接：探测/懒启动服务（`spawn(python, -m video_notes.cli serve)`）、提交链接、轮询任务、读取笔记、退出时关闭服务 |
| `src/electron/main.ts` | 注册 `video-notes:status/submit/poll/get-note` 四个 IPC（带 caller/phase 校验），`before-quit` 关闭服务 |
| `src/electron/preload.ts` / `preload.d.ts` | 暴露 `window.electronAPI.videoNotes.{status,submit,poll,getNote}` |
| `src/services/videoNotesClient.ts` | 渲染层客户端：`importBiliLink`（提交→轮询→摘要）、`submitBiliLinkToNote`、`fetchVideoNoteSummary` |
| `src/components/PlanBuilder.tsx` | 计划向导第一步新增「从 B站链接导入」输入框：解析成功后把笔记摘要注入「学习目标」，复用原有计划生成流程 |

### 视频学习工具侧（D:\视频学习工具，改动清单如下）

| 文件 | 说明 |
|------|------|
| `src/video_notes/download/normalize.py` | `ResolvedURL` 加 `kind`（video/article）；新增 `BILI_CV_RE` 识别专栏 `cv\d+`，BILIBILI 分支先判文章再判视频 |
| `src/video_notes/download/bilibili_article.py` | 新增：`fetch_article`（`api.bilibili.com/x/article/view`，仅 UA 头避开 -352 风控）+ lxml 提取正文纯文本 |
| `src/video_notes/notes/pipeline.py` | `run()` 分流：`kind==article` 走 `_run_article`（构造文章 Transcript 复用 `_summarize`/`_render`），否则走原视频链路 |
| `src/video_notes/notes/render.py` | 文章笔记渲染：duration 显示「文章」、时间戳链接降级为纯文本、frontmatter 类型标注 |
| `src/video_notes/web/app.py` | 新增 `GET /api/notes/{note_id}/json`（返回 note+doc+meta，供学习助手取结构化笔记） |

### 链路数据流

```
B站链接（视频 BV / 文章 cv）
  → 学习助手 PlanBuilder「从 B站链接导入」粘贴
  → 主进程 videoNotesBridge 确保服务在 8765 运行（首次 spawn Python venv）
  → POST /api/jobs → 轮询 GET /api/jobs/{id} 到 done
  → GET /api/notes/{note_id}/json 取 NoteDoc
  → 渲染层拼摘要注入「学习目标」
  → 原有 plan-generation（callLLM + runPlanGeneration）生成 PlanNode 树
  → onBatchCreate 创建项目笔记（接入计划体系）
```

### 验证记录

- 文章链路：`bilibili.com/read/cv1` → 笔记（标题/大纲×4/自测×4/术语×6）完整产出 ✅
- 视频链路：`bilibili.com/video/BV1GJ411x7h7` → 进入转写阶段（视频解析链路未受文章分支影响）✅
- 桥接：`ensureVideoNotesService` 自动 spawn 服务（1.6s 就绪）+ submit/poll/getNote/shutdown 全链路 ✅
- 构建：`build`/`build:electron`/`lint` 全绿；GUI 冒烟窗口常驻 ✅

### 已知限制

- B站专栏接口（`/x/article/view`）在代理/共享 IP 下会触发间歇性 -352 风控（单次正常请求可稳定通过）；网页版 `read/cvX` 为验证码页，暂不做降级抓取。
- STT 语音后端（`release/stt_dist`）与模型（`models/`）未打入安装包（既有可选组件，非本次回归）。

## 学习助手网页版（Study Assistant Web）

> 独立网页版「学习助手 · Study Assistant」：浏览器打开即用，B站链接 → 结构化笔记 → 学习计划，无需安装 Electron 桌面应用。落地在视频工具的 FastAPI Web 服务（127.0.0.1:8765），与桌面版共用同一解析后端。

### 新增文件

| 文件 | 说明 |
|------|------|
| `src/video_notes/plan/__init__.py` | 学习计划生成包 |
| `src/video_notes/plan/prompt.py` | 学习计划提示词（移植自学习助手 `planGenerationPrompt.ts` + `planCoreScope.ts`，含纳瓦尔式取舍/金字塔原理/17 条生成规则/核心20%范围规则） |
| `src/video_notes/plan/planner.py` | `Planner.generate()`：笔记 → 学习计划（复用 LLMClient），结果落盘 `{video_id}.plan.json` 命中缓存秒回 |
| `src/video_notes/web/templates/plan.html` | 网页版页面（黛蓝品牌色，与学习助手一致） |
| `src/video_notes/web/static/plan.js` | 前端逻辑：提交链接 → 轮询笔记 → 渲染笔记摘要 → 生成计划 → 递归渲染计划树 |
| `src/video_notes/web/app.py` | 新增 `GET /plan`（页面）与 `POST /api/notes/{note_id}/plan`（生成计划） |

### 接口

- `POST /api/notes/{note_id}/plan`：`{goal?}` → `{note_id, plan}`；`plan` 结构与学习助手 `runPlanGeneration` 输出一致（`isComplete`/`rootTitle`/`planMeta`/`planTree`）。追问场景返回 `isComplete:false` + `question`，前端引导用户补目标重试。计划落盘复用，二次请求 68ms 命中缓存。

### 验证记录

- `/plan` 页面 200，含「学习助手」品牌标题 ✅
- `POST /api/notes/{id}/plan` 生成完整计划：`AI公司求职个人网页` 笔记 → `核心20%`（4 子项目）+ `扩展`（2 子项目），日期/优先级/验收产出/前置依赖齐全 ✅
- `plan.js` 语法（node --check）+ 静态资源加载（200）✅
- 计划缓存复用（68ms 秒回）✅
