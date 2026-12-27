import { NextResponse, type NextRequest } from 'next/server';
import { put } from '@vercel/blob';
import { getAdminSession } from '@/lib/admin/session';
import { writeAuditEvent } from '@/lib/admin/audit';
import { hasBlobAccess } from '@/lib/content/store';

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/gif',
  'image/svg+xml',
]);

const EXTENSION_BY_TYPE: Record<string, string> = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/svg+xml': 'svg',
};

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (!hasBlobAccess()) {
    return NextResponse.json({ error: 'Storage unavailable' }, { status: 503 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: 'Invalid form data' }, { status: 400 });
  }

  const file = form.get('file');
  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'No file provided' }, { status: 400 });
  }

  if (!ALLOWED_TYPES.has(file.type)) {
    return NextResponse.json({ error: 'Unsupported file type' }, { status: 415 });
  }

  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: 'File too large (max 5 MB)' }, { status: 413 });
  }

  const extension = EXTENSION_BY_TYPE[file.type] ?? 'bin';
  const key = `content/uploads/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${extension}`;

  try {
    const blob = await put(key, file, {
      access: 'private',
      contentType: file.type,
      addRandomSuffix: false,
    });

    await writeAuditEvent({
      type: 'content-save',
      email: session.user?.email ?? undefined,
      detail: `upload ${blob.url}`,
    });

    return NextResponse.json({ url: blob.url });
  } catch {
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
  }
}
