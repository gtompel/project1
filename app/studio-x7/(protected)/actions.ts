'use server';

import { revalidatePath } from 'next/cache';
import type { CVData } from '@/lib/cv-data';
import type { PortfolioOverrides } from '@/lib/portfolio-content';
import { cvSchema, portfolioSchema } from '@/lib/content/schemas';
import {
  readDocument,
  writeDocument,
  restoreRevision,
  pruneRevisions,
  listRevisions,
  parseKind,
  type RevisionInfo,
} from '@/lib/content/store';
import { requireAdmin } from '@/lib/admin/session';
import { writeAuditEvent } from '@/lib/admin/audit';

export type ActionResult = { ok: true } | { ok: false; error: string };

function revalidateContent() {
  revalidatePath('/', 'layout');
}

function parseError(error: unknown): string {
  if (error instanceof Error) {
    if (error.message === 'UNAUTHORIZED') return 'Нет доступа';
    return error.message;
  }
  return 'Неизвестная ошибка';
}

export async function saveCvAction(data: CVData): Promise<ActionResult> {
  try {
    const session = await requireAdmin();
    const parsed = cvSchema.safeParse(data);
    if (!parsed.success) {
      return { ok: false, error: 'Некорректные данные CV' };
    }
    const meta = await writeDocument('cv', parsed.data, session.user?.email ?? undefined);
    revalidateContent();
    await writeAuditEvent({
      type: 'content-save',
      email: session.user?.email ?? undefined,
      detail: `cv v${meta.version}`,
    });
    return { ok: true };
  } catch (error) {
    return { ok: false, error: parseError(error) };
  }
}

export async function savePortfolioAction(data: PortfolioOverrides): Promise<ActionResult> {
  try {
    const session = await requireAdmin();
    const parsed = portfolioSchema.safeParse(data);
    if (!parsed.success) {
      return { ok: false, error: 'Некорректные данные портфолио' };
    }
    const meta = await writeDocument('portfolio', parsed.data, session.user?.email ?? undefined);
    revalidateContent();
    await writeAuditEvent({
      type: 'content-save',
      email: session.user?.email ?? undefined,
      detail: `portfolio v${meta.version}`,
    });
    return { ok: true };
  } catch (error) {
    return { ok: false, error: parseError(error) };
  }
}

export async function importContentAction(
  kind: string,
  rawJson: string,
): Promise<ActionResult> {
  try {
    const session = await requireAdmin();
    const parsedKind = parseKind(kind);

    let json: unknown;
    try {
      json = JSON.parse(rawJson);
    } catch {
      return { ok: false, error: 'Некорректный JSON' };
    }

    const schema = parsedKind === 'cv' ? cvSchema : portfolioSchema;
    const parsed = schema.safeParse(json);
    if (!parsed.success) {
      return { ok: false, error: 'Данные не соответствуют схеме' };
    }

    const meta = await writeDocument(parsedKind, parsed.data as never, session.user?.email ?? undefined);
    revalidateContent();
    await writeAuditEvent({
      type: 'content-import',
      email: session.user?.email ?? undefined,
      detail: `${parsedKind} v${meta.version}`,
    });
    return { ok: true };
  } catch (error) {
    return { ok: false, error: parseError(error) };
  }
}

export async function restoreRevisionAction(kind: string, url: string): Promise<ActionResult> {
  try {
    const session = await requireAdmin();
    const parsedKind = parseKind(kind);
    const meta = await restoreRevision(parsedKind, url, session.user?.email ?? undefined);
    if (!meta) {
      return { ok: false, error: 'Ревизия не найдена' };
    }
    revalidateContent();
    await writeAuditEvent({
      type: 'content-restore',
      email: session.user?.email ?? undefined,
      detail: `${parsedKind} v${meta.version}`,
    });
    return { ok: true };
  } catch (error) {
    return { ok: false, error: parseError(error) };
  }
}

export async function pruneRevisionsAction(kind: string): Promise<ActionResult> {
  try {
    await requireAdmin();
    const parsedKind = parseKind(kind);
    await pruneRevisions(parsedKind);
    return { ok: true };
  } catch (error) {
    return { ok: false, error: parseError(error) };
  }
}

export async function seedDefaultsAction(kind: string): Promise<ActionResult> {
  try {
    const session = await requireAdmin();
    const parsedKind = parseKind(kind);
    const current = await readDocument(parsedKind);
    if (current.seeded) {
      return { ok: false, error: 'Контент уже существует' };
    }
    await writeDocument(parsedKind, current.document.data as never, session.user?.email ?? undefined);
    revalidateContent();
    return { ok: true };
  } catch (error) {
    return { ok: false, error: parseError(error) };
  }
}

export async function listRevisionsAction(kind: string): Promise<RevisionInfo[]> {
  try {
    await requireAdmin();
    return await listRevisions(parseKind(kind));
  } catch {
    return [];
  }
}
