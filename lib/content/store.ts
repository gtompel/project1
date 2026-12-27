import { put, list, del, get } from '@vercel/blob';
import { cvData, type CVData } from '@/lib/cv-data';
import type { PortfolioOverrides } from '@/lib/portfolio-content';
import {
  cvSchema,
  portfolioSchema,
  type ContentKind,
  type ContentMeta,
  type ContentDocument,
} from '@/lib/content/schemas';


const CONTENT_PREFIX = 'content';
const REVISIONS_PREFIX = `${CONTENT_PREFIX}/revisions`;

const DOCUMENT_PATHNAMES: Record<ContentKind, string> = {
  cv: `${CONTENT_PREFIX}/cv.json`,
  portfolio: `${CONTENT_PREFIX}/portfolio.json`,
};

export const CONTENT_TAGS: Record<ContentKind, string> = {
  cv: 'content:cv',
  portfolio: 'content:portfolio',
};


export function hasBlobAccess(): boolean {
  if (process.env.BLOB_READ_WRITE_TOKEN) return true;
  return Boolean(process.env.BLOB_STORE_ID && (process.env.VERCEL_OIDC_TOKEN || process.env.VERCEL));
}

function assertToken() {
  if (!hasBlobAccess()) {
    throw new Error(
      'Хранилище Blob недоступно: задайте BLOB_READ_WRITE_TOKEN локально или подключите Blob Store к проекту на Vercel (см. docs/admin-setup.md).',
    );
  }
}

function isKind(value: string): value is ContentKind {
  return value === 'cv' || value === 'portfolio';
}

export function parseKind(value: string): ContentKind {
  if (!isKind(value)) {
    throw new Error(`Неизвестный тип контента: ${value}`);
  }
  return value;
}


// Хранилище Blob настроено с приватным доступом: чтение только через get() с токеном.
async function readBlobText(urlOrPathname: string): Promise<string | null> {
  assertToken();
  const result = await get(urlOrPathname, { access: 'private', useCache: false });
  if (!result || result.statusCode !== 200 || !result.stream) return null;
  return new Response(result.stream).text();
}

async function readRaw(pathname: string): Promise<string | null> {
  assertToken();
  const { blobs } = await list({ prefix: pathname, limit: 10 });
  const match = blobs.find((blob) => blob.pathname === pathname);
  if (!match) return null;
  return readBlobText(match.pathname);
}

async function writeRaw(pathname: string, text: string): Promise<void> {
  assertToken();
  await put(pathname, text, {
    access: 'private',
    contentType: 'application/json',
    addRandomSuffix: false,
    allowOverwrite: true,
  });
}

export function getDefaultContent<K extends ContentKind>(
  kind: K,
): K extends 'cv' ? CVData : PortfolioOverrides {
  if (kind === 'cv') {
    return cvData as never;
  }
  return {} as never;
}

export async function readDocument<K extends ContentKind>(
  kind: K,
): Promise<{ document: ContentDocument<K extends 'cv' ? CVData : PortfolioOverrides>; seeded: boolean }> {
  const raw = await readRaw(DOCUMENT_PATHNAMES[kind]);
  const schema = kind === 'cv' ? cvSchema : portfolioSchema;

  if (raw) {
    try {
      const parsed = JSON.parse(raw) as Partial<ContentDocument<unknown>>;
      const data = schema.safeParse(parsed.data);
      if (data.success) {
        const meta: ContentMeta = {
          version: typeof parsed.meta?.version === 'number' ? parsed.meta.version : 1,
          updatedAt: parsed.meta?.updatedAt ?? new Date(0).toISOString(),
          updatedBy: parsed.meta?.updatedBy,
        };
        return {
          document: { meta, data: data.data } as ContentDocument<
            K extends 'cv' ? CVData : PortfolioOverrides
          >,
          seeded: true,
        };
      }
    } catch {
      // повреждённый JSON — отдаём дефолт ниже
    }
  }

  return {
    document: {
      meta: { version: 0, updatedAt: new Date(0).toISOString() },
      data: getDefaultContent(kind),
    },
    seeded: false,
  };
}

export async function writeDocument<K extends ContentKind>(
  kind: K,
  data: K extends 'cv' ? CVData : PortfolioOverrides,
  updatedBy?: string,
): Promise<ContentMeta> {

  const current = await readDocument(kind);
  if (current.seeded) {
    await saveRevision(kind, current.document);
  }

  const meta: ContentMeta = {
    version: current.document.meta.version + 1,
    updatedAt: new Date().toISOString(),
    updatedBy,
  };

  const document: ContentDocument<unknown> = { meta, data };
  await writeRaw(DOCUMENT_PATHNAMES[kind], JSON.stringify(document));
  return meta;
}


export async function saveRevision<K extends ContentKind>(
  kind: K,
  document: ContentDocument<K extends 'cv' ? CVData : PortfolioOverrides>,
): Promise<void> {
  const stamp = Date.now();
  const pathname = `${REVISIONS_PREFIX}/${kind}/${stamp}.json`;
  await writeRaw(pathname, JSON.stringify(document));
}

export type RevisionInfo = {
  pathname: string;
  url: string;
  uploadedAt: Date;
  size: number;
};

export async function listRevisions(kind: ContentKind): Promise<RevisionInfo[]> {
  assertToken();
  const { blobs } = await list({ prefix: `${REVISIONS_PREFIX}/${kind}/` });
  return blobs
    .map((blob) => ({
      pathname: blob.pathname,
      url: blob.url,
      uploadedAt: blob.uploadedAt,
      size: blob.size,
    }))
    .sort((a, b) => b.uploadedAt.getTime() - a.uploadedAt.getTime());
}

export async function readRevision<K extends ContentKind>(
  kind: K,
  url: string,
): Promise<ContentDocument<K extends 'cv' ? CVData : PortfolioOverrides> | null> {
  assertToken();
  const text = await readBlobText(url);
  if (text === null) return null;
  try {
    const parsed = JSON.parse(text) as ContentDocument<unknown>;
    const schema = kind === 'cv' ? cvSchema : portfolioSchema;
    const data = schema.safeParse(parsed.data);
    if (!data.success) return null;
    return {
      meta: parsed.meta,
      data: data.data,
    } as ContentDocument<K extends 'cv' ? CVData : PortfolioOverrides>;
  } catch {
    return null;
  }
}

export async function restoreRevision(
  kind: ContentKind,
  url: string,
  updatedBy?: string,
): Promise<ContentMeta | null> {
  const revision = await readRevision(kind, url);
  if (!revision) return null;
  return writeDocument(kind, revision.data as never, updatedBy);
}

export async function pruneRevisions(kind: ContentKind, keep = 20): Promise<number> {
  const revisions = await listRevisions(kind);
  const stale = revisions.slice(keep);
  if (stale.length === 0) return 0;
  await del(stale.map((revision) => revision.url));
  return stale.length;
}
