# 学习助手（Study Assistant）功能对齐清单

> 二次开发基线：基于开源项目 [GlimmerElve/LogiNote-Chinese-version-](https://github.com/GlimmerElve/LogiNote-Chinese-version-)（MIT License，desktop v1.1.2）全量继承。
> 本清单逐条对齐上游功能，标注「已对齐（保留原实现）」/「已改品牌」/「待处理」，作为功能回归与验收的依据。

## 对齐原则

- **功能零删减**：上游全部学习功能代码原样保留，仅做品牌名/UI 视觉翻新。
- **UI 重做**：设计令牌（`src/styles/design-tokens.css`）、logo、侧边栏/启动页品牌区、窗口标题、安装包名全部更换为新品牌「学习助手 / Study Assistant」。
- **技术标识**：`logi-note` → `study-assistant`、`loginote` → `studyassistant`、`LOGINOTE_*` → `STUDYASSISTANT_*`（数据目录、存储键、环境变量、进程分区、自定义事件、UA 头等）。
- **数据兼容**：用户数据目录 `~\.logi-note` 改为 `~\.study-assistant`（全新品牌，不做旧数据迁移）。

## 功能对齐明细

| # | 上游功能 | 实现位置（src/…） | 状态 |
|---|---------|------------------|------|
| 1 | 学习规划（项目树/叶子项目/里程碑/周预算/联网补充降级） | `services/planGenerationRunner.ts`、`planProjectState.ts`、`planMilestoneState.ts`、`planAdjustmentService.ts`、`planConditionService.ts`、`planCompletion.ts`、`planResearch.ts`、`publishedPlanEditor.ts`、`planPortfolioEditor.ts`、`learningProjectQueue.ts`、`learningCapacity.ts`、`learningCompletion.ts`、`newPlanStructureDates.ts`、`workflows/planGenerationPrompt.ts` | 已对齐（保留） |
| 2 | 个性化教材生成（章节/来源/绑定资料/RAG） | `workflows/textbookPrompt.ts`、`textbookPromptV2.ts`、`textbookPromptDisclosure.ts`、`textbookPromptLoader.ts`、`textbookReviewPrompt.ts`、`services/textbookReferenceRag.ts`、`docs/personalized-textbook-phase-*.md`（零~四阶段） | 已对齐（保留） |
| 3 | 简测卡片（概念/判断/推理题型） | `services/knowledgeExtractionService.ts`、`knowledgePointSelector.ts`、`conceptBatchService.ts`、`conceptBatchRuntime.ts`、`conceptFillService.ts`、`conceptAugmentation.ts`、`public/quick-check-preview.html` | 已对齐（保留） |
| 4 | 个人认知 RAG + 图谱（认知块/关系/确认卡写入） | `services/knowledgeRagClient.ts`、`documentRagClient.ts`、`ragService.ts`、`embeddingService.ts`、`knowledgeGraphModel.ts`、`documentGraph*.ts`、`wikiKnowledge.ts`、`knowledgeLifecycle.ts`、`knowledgeMaintenance.ts`、`workflows/documentGraph*.ts` | 已对齐（保留） |
| 5 | Agent（多标签/工具调用/预算/状态） | `services/aiService.ts`、`llmService.ts`、`llmStreamService.ts`、`llmModelSelection.ts`、`llmProviderSelection.ts`、`llmOutputBudget.ts`、`llmThinkingPolicy.ts`、`workflows/agentPrompt.ts`、`components/AgentOrb.tsx` | 已对齐（保留；品牌句改「学习助手」） |
| 6 | 笔记（[[双链]]、富文本、公式、mermaid） | `services/markdownWikiLinks.ts`、`markdownAutoLink.ts`、`markdownMdxCompatibility.ts`、`noteCreation.ts`、`noteSaveBaseline.ts`、`noteSaveRecovery.ts`、`noteRename.ts`、`noteSearch.ts`、`noteResolver.ts`、`noteMetadata*.ts`、`vaultFsService.ts`、`components/NoteEditor*` | 已对齐（保留） |
| 7 | 心流学习（专注/白噪音/定时/复述/本地语音转文字） | `services/flowStorage.ts`、`flowResourceScope.ts`、`speechRecognition.ts`、`sttClient.ts`、`sttHotwords.ts`、`components/FlowShadowWorkbench.tsx`、`FlowResultView.tsx`、`backgroundnoise/` | 已对齐（保留） |
| 8 | 复盘分析（论证结构/苏格拉底） | `services/reviewPrompt.ts`、`reviewAssessment.ts`、`reviewDraft.ts`、`reviewEvidence.ts`、`reviewIntent.ts`、`reviewReferenceRubric.ts`、`reviewTutorContext.ts`、`documentArgumentV5*.ts`、`components/ArgumentEditorFrame.tsx`、`argument-editor.html` | 已对齐（保留） |
| 9 | 间隔复习与画像（艾宾浩斯/掌握度/11 维画像） | `services/reviewScheduler.ts`、`masteryReadModel.ts`、`knowledgeScoringService.ts`、`knowledgePracticeTime.ts`、`workflows/knowledgeMasteryPrompt.ts`、`services/userStateService.ts`、`electronUserState.ts` | 已对齐（保留） |
| 10 | STORM 式研究（联网证据→多视角→矛盾图谱→简报→模拟评审） | `services/stormResearch.ts`、`stormService.ts`、`stormNoteWrite.ts`、`webEvidenceKind.ts`、`workflows/stormPrompt.ts` | 已对齐（保留） |
| 11 | 场景模拟（S2 插件 ZIP + H5P 沙箱） | `workflows/scenePrompt.ts`、`sceneComputePrompt.ts`、`sceneGeneralPrompt.ts`、`src/interaction-packs/`、`src/electron/h5pPlayerPage.ts`、`docs/s2-*.md`、`docs/scene-*.md` | 已对齐（保留） |
| 12 | 社区共享（配对/资源/知识库） | `apps/community-api/`、`apps/community-web/`、`packages/community-contracts/`、`src/electron/communityHost.ts` | 已对齐（保留；显示名改「学习助手」） |
| 13 | 学习资源统筹工作台 | `services/resource*.ts`、`localResource.ts`、`resourceDownloads.ts`、`src/electron/resourceBrowser.ts`、`resource-workbench.html` | 已对齐（保留；标题改「学习助手 · 学习资源统筹工作台」） |

## 品牌化改动清单（UI 视觉重做）

- **logo**：上游「世界树 + 墨绿」→ 新「书 + 新芽」（黛蓝 `#2B5480`）。资产：`public/studyassistant-mark.svg|png`、`src/assets/studyassistant-mark.png`（CSS mask 字形）、`build/icon.ico|png`、`docs/assets/studyassistant-readme.svg`、`design/studyassistant-world-tree-selected.png`。
- **配色**：`src/styles/design-tokens.css` 浅色/深色主题全部重映射为黛蓝纸色体系（主色 `--ln-accent: #2b5480`）；`src/index.css` 的 `@theme` 蓝紫 ramp 重映射为新主色。
- **品牌文案**：侧边栏「学习助手 · Study Assistant」+ 口号「日拱一卒 / 知识在复习中生根」；窗口标题「学习助手 · 个人认知」；安装包名「学习助手-Setup-x.y.z.exe」；各 html `<title>` 与 `lang`。
- **产品标识**：`package.json` name=`study-assistant`、version=`1.0.0`；`electron-builder.yml` appId=`com.studyassistant.app`、productName=`学习助手`、win.executableName=`StudyAssistant`、icon=`build/icon.ico`。

## 验收口径

- 功能回归：以上 13 项能力逐项可运行（与上游一致），无删减、无降级。
- 品牌一致性：全库无 `loginote`/`logi-note` 残留（技术标识已全部替换为 studyassistant/study-assistant）；所有用户可见文案为中文「学习助手」。
- 构建：`npm run build`（前端）、`npm run build:electron`（主进程）、`npm run lint`（tsc 全量类型检查）均通过；`npm run electron` 可启动；`npm run dist` 可打安装包。
