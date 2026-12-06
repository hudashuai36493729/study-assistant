/**
 * 视频学习工具桥接（B站视频/文章 → 结构化笔记 → 学习计划）。
 *
 * 定位：视频学习工具是用户独立部署的 Python 项目（默认 D:\视频学习工具），
 * 通过本地 HTTP 服务（127.0.0.1:8765，FastAPI）对外提供「链接 → 结构化笔记」能力。
 * 学习助手作为客户端：探测/拉起服务、提交链接、轮询任务、读取笔记结构化数据，
 * 再把笔记摘要注入学习计划生成流程。
 */
import { spawn, type ChildProcess } from 'child_process';
import { existsSync } from 'fs';
import path from 'path';

export const VIDEO_NOTES_DEFAULT_PORT = 8765;

/** 默认的视频学习工具项目根目录（用户明确放在这里）。 */
const DEFAULT_ROOTS = ['D:\\视频学习工具', 'D:\\video-notes', 'D:\\VideoNotes'];

const HEALTH_TIMEOUT_MS = 2_000;
const STARTUP_TIMEOUT_MS = 30_000;
const POLL_INTERVAL_MS = 500;

export interface VideoNotesHealth {
  running: boolean;
  url: string;
  error?: string;
}

export interface VideoNotesJob {
  id: string;
  url: string;
  platform: string;
  video_id: string;
  status: string; // queued | running | done | failed
  stage: string;
  progress: number;
  message: string;
  error_code: string;
  hint: string;
  note_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface VideoNotesNotePayload {
  note: Record<string, unknown>;
  doc: Record<string, unknown> | null;
  meta: Record<string, unknown> | null;
}

let serviceChild: ChildProcess | null = null;
let ensurePromise: Promise<VideoNotesHealth> | null = null;

function rootFromEnv(): string | null {
  const v = process.env.STUDYASSISTANT_VIDEO_NOTES_ROOT?.trim();
  return v ? v : null;
}

/** 探测视频学习工具项目根目录。 */
function resolveRoot(): string | null {
  const env = rootFromEnv();
  if (env && existsSync(env)) return env;
  for (const candidate of DEFAULT_ROOTS) {
    if (existsSync(candidate)) return candidate;
  }
  return null;
}

/** 探测可用的 Python 解释器（优先 venv）。 */
function resolvePython(root: string): string | null {
  const candidates = [
    path.join(root, '.venv', 'Scripts', 'python.exe'),
    path.join(root, 'venv', 'Scripts', 'python.exe'),
    path.join(root, '.venv', 'Scripts', 'vn.exe'),
  ];
  for (const candidate of candidates) {
    if (existsSync(candidate)) return candidate;
  }
  return null;
}

function baseUrl(port: number): string {
  return `http://127.0.0.1:${port}`;
}

async function probeHealth(port: number): Promise<boolean> {
  try {
    const res = await fetch(`${baseUrl(port)}/health`, {
      signal: AbortSignal.timeout(HEALTH_TIMEOUT_MS),
    });
    if (!res.ok) return false;
    const body = (await res.json()) as { ok?: boolean };
    return body.ok === true;
  } catch {
    return false;
  }
}

/** 幂等地确保视频学习工具服务在本地运行（探测 → 拉起 → 轮询就绪）。 */
export function ensureVideoNotesService(port: number = VIDEO_NOTES_DEFAULT_PORT): Promise<VideoNotesHealth> {
  if (ensurePromise) return ensurePromise;
  ensurePromise = (async () => {
    if (await probeHealth(port)) {
      return { running: true, url: baseUrl(port) };
    }

    const root = resolveRoot();
    if (!root) {
      return {
        running: false,
        url: baseUrl(port),
        error: '未找到视频学习工具目录（默认 D:\\视频学习工具），请设置环境变量 STUDYASSISTANT_VIDEO_NOTES_ROOT',
      };
    }
    const python = resolvePython(root);
    if (!python) {
      return {
        running: false,
        url: baseUrl(port),
        error: `视频学习工具目录 ${root} 缺少 .venv\\Scripts\\python.exe，请先安装依赖`,
      };
    }

    let child: ChildProcess;
    try {
      child = spawn(
        python,
        ['-m', 'video_notes.cli', 'serve', '--host', '127.0.0.1', '--port', String(port)],
        { cwd: root, windowsHide: true, stdio: 'ignore', detached: false },
      );
      serviceChild = child;
      child.on('error', (err) => {
        console.warn('[video-notes] 服务启动失败:', err.message);
        if (serviceChild === child) serviceChild = null;
      });
      child.on('exit', (code) => {
        console.log('[video-notes] 服务退出，code =', code);
        if (serviceChild === child) serviceChild = null;
      });
    } catch (err) {
      return {
        running: false,
        url: baseUrl(port),
        error: `拉起视频学习工具服务失败：${err instanceof Error ? err.message : String(err)}`,
      };
    }

    const deadline = Date.now() + STARTUP_TIMEOUT_MS;
    while (Date.now() < deadline) {
      if (await probeHealth(port)) {
        return { running: true, url: baseUrl(port) };
      }
      await new Promise((resolve) => setTimeout(resolve, POLL_INTERVAL_MS));
    }
    return {
      running: false,
      url: baseUrl(port),
      error: '视频学习工具服务启动超时（30s），请检查其依赖与日志 logs/app.log',
    };
  })();
  ensurePromise.finally(() => {
    ensurePromise = null;
  });
  return ensurePromise;
}

async function ensureRunning(port: number): Promise<string> {
  const health = await ensureVideoNotesService(port);
  if (!health.running) throw new Error(health.error || '视频学习工具服务未运行');
  return health.url;
}

export async function videoNotesSubmit(url: string, port: number = VIDEO_NOTES_DEFAULT_PORT): Promise<{ job_id: string; deduped?: boolean }> {
  const base = await ensureRunning(port);
  const res = await fetch(`${base}/api/jobs`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url, force: false, no_ocr: false }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`提交链接失败（HTTP ${res.status}）`);
  return (await res.json()) as { job_id: string; deduped?: boolean };
}

export async function videoNotesPoll(jobId: string, port: number = VIDEO_NOTES_DEFAULT_PORT): Promise<VideoNotesJob> {
  const base = await ensureRunning(port);
  const res = await fetch(`${base}/api/jobs/${encodeURIComponent(jobId)}`, {
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`查询任务失败（HTTP ${res.status}）`);
  return (await res.json()) as VideoNotesJob;
}

export async function videoNotesGetNote(noteId: string, port: number = VIDEO_NOTES_DEFAULT_PORT): Promise<VideoNotesNotePayload> {
  const base = await ensureRunning(port);
  const res = await fetch(`${base}/api/notes/${encodeURIComponent(noteId)}/json`, {
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`读取笔记失败（HTTP ${res.status}）`);
  return (await res.json()) as VideoNotesNotePayload;
}

/** 学习助手退出时关闭服务子进程（避免孤儿进程）。 */
export function shutdownVideoNotesService(): void {
  if (serviceChild) {
    try {
      serviceChild.kill();
    } catch {
      /* ignore */
    }
    serviceChild = null;
  }
}
