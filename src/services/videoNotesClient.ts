/**
 * 渲染进程侧的视频学习工具客户端：封装「提交 B站链接 → 轮询任务 → 读取笔记」，
 * 并把笔记摘要整理成可注入学习计划生成流程的「学习目标」文本。
 */
export interface VideoNotesJobLite {
  id: string;
  status: string; // queued | running | done | failed
  stage: string;
  progress: number;
  message: string;
  error_code: string;
  hint: string;
  note_id: string | null;
}

export interface VideoNotesOutlineSection {
  heading?: string;
  points?: string[];
  quotes?: string[];
  formulas?: string[];
  code?: string[];
}

export interface VideoNotesDocLite {
  title?: string;
  one_liner?: string;
  outline?: VideoNotesOutlineSection[];
  action_items?: string[];
  glossary?: { term?: string; meaning?: string }[];
}

export interface VideoNotesImportSummary {
  noteId: string;
  title: string;
  oneLiner: string;
  outlineHeadings: string[];
  /** 用于注入「学习目标」的完整摘要文本。 */
  summary: string;
}

const IMPORT_TIMEOUT_MS = 10 * 60 * 1000; // 视频解析可能耗时数分钟
const POLL_INTERVAL_MS = 1_500;

function api() {
  const api = window.electronAPI?.videoNotes;
  if (!api?.submit || !api?.poll || !api?.getNote) {
    throw new Error('B站链接导入需要桌面版支持，请重启后重试。');
  }
  return api;
}

function jobError(job: VideoNotesJobLite): string {
  return ['解析失败', job.error_code || '', job.message || '', job.hint ? `（${job.hint}）` : '']
    .filter(Boolean)
    .join(' ')
    .trim();
}

/** 提交链接并轮询直到产出笔记；返回 noteId。 */
export async function submitBiliLinkToNote(
  url: string,
  onProgress?: (job: VideoNotesJobLite) => void,
  signal?: AbortSignal,
): Promise<string> {
  const { submit, poll } = api();
  signal?.throwIfAborted();
  const { job_id } = await submit(url);
  const deadline = Date.now() + IMPORT_TIMEOUT_MS;
  while (Date.now() < deadline) {
    signal?.throwIfAborted();
    const job = await poll(job_id);
    onProgress?.(job);
    if (job.status === 'done') {
      if (!job.note_id) throw new Error('任务完成但未生成笔记，请重试。');
      return job.note_id;
    }
    if (job.status === 'failed') throw new Error(jobError(job));
    await new Promise((resolve) => setTimeout(resolve, POLL_INTERVAL_MS));
  }
  throw new Error('解析超时（超过 10 分钟），请稍后重试。');
}

/** 读取笔记并整理为学习目标摘要。 */
export async function fetchVideoNoteSummary(noteId: string, signal?: AbortSignal): Promise<VideoNotesImportSummary> {
  const { getNote } = api();
  signal?.throwIfAborted();
  const payload = await getNote(noteId);
  const doc = (payload.doc ?? {}) as VideoNotesDocLite;
  const title = String(doc.title ?? '').trim();
  const oneLiner = String(doc.one_liner ?? '').trim();
  const outlineHeadings = (Array.isArray(doc.outline) ? doc.outline : [])
    .map((section) => String(section?.heading ?? '').trim())
    .filter(Boolean);
  const parts: string[] = [];
  if (title) parts.push(`《${title}》`);
  if (oneLiner) parts.push(oneLiner);
  if (outlineHeadings.length) parts.push(`核心内容：${outlineHeadings.slice(0, 8).join('、')}`);
  return {
    noteId,
    title,
    oneLiner,
    outlineHeadings,
    summary: parts.join('。') || title || 'B站内容学习计划',
  };
}

/** 一键流程：提交 → 轮询 → 摘要，供调用方直接取「学习目标」文本。 */
export async function importBiliLink(
  url: string,
  onProgress?: (job: VideoNotesJobLite) => void,
  signal?: AbortSignal,
): Promise<VideoNotesImportSummary> {
  const noteId = await submitBiliLinkToNote(url, onProgress, signal);
  return fetchVideoNoteSummary(noteId, signal);
}
