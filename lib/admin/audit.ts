import { put, list, get } from '@vercel/blob';
import { hasBlobAccess } from '@/lib/content/store';

export type AuditEventType =
  | 'login-success'
  | 'login-failed'
  | 'login-blocked'
  | 'logout'
  | 'content-save'
  | 'content-restore'
  | 'content-import';

export type AuditEvent = {
  type: AuditEventType;
  email?: string;
  detail?: string;
  at: string;
};

const AUDIT_PREFIX = 'content/audit';

function hasToken() {
  return hasBlobAccess();
}

export async function writeAuditEvent(event: Omit<AuditEvent, 'at'>): Promise<void> {
  const payload: AuditEvent = { ...event, at: new Date().toISOString() };

  console.info('[audit]', JSON.stringify(payload));

  if (!hasToken()) return;

  try {
    const stamp = Date.now();
    const rand = Math.random().toString(36).slice(2, 8);
    await put(`${AUDIT_PREFIX}/${stamp}-${rand}.json`, JSON.stringify(payload), {
      access: 'private',
      contentType: 'application/json',
      addRandomSuffix: false,
      allowOverwrite: true,
    });
  } catch (error) {
    console.error('[audit] не удалось записать событие', error);
  }
}

export type AuditRecord = AuditEvent & { url: string };

export async function listAuditEvents(limit = 100): Promise<AuditRecord[]> {
  if (!hasToken()) return [];
  try {
    const { blobs } = await list({ prefix: `${AUDIT_PREFIX}/` });
    const recent = blobs
      .sort((a, b) => b.uploadedAt.getTime() - a.uploadedAt.getTime())
      .slice(0, limit);

    const records = await Promise.all(
      recent.map(async (blob) => {
        try {
          const result = await get(blob.pathname, { access: 'private', useCache: false });
          if (!result || result.statusCode !== 200 || !result.stream) return null;
          const parsed = (await new Response(result.stream).json()) as AuditEvent;
          return { ...parsed, url: blob.url } satisfies AuditRecord;
        } catch {
          return null;
        }
      }),
    );

    return records.filter((record): record is AuditRecord => record !== null);
  } catch (error) {
    console.error('[audit] не удалось прочитать события', error);
    return [];
  }
}
