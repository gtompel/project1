import { NextResponse, type NextRequest } from 'next/server';
import { readDocument, parseKind } from '@/lib/content/store';

export const dynamic = 'force-dynamic';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ kind: string }> },
) {
  const { kind } = await params;

  let parsedKind;
  try {
    parsedKind = parseKind(kind);
  } catch {
    return NextResponse.json({ error: 'Unknown content kind' }, { status: 404 });
  }

  try {
    const { document, seeded } = await readDocument(parsedKind);
    return NextResponse.json(
      { data: document.data, version: document.meta.version, seeded },
      { headers: { 'Cache-Control': 'no-store' } },
    );
  } catch {
    return NextResponse.json({ error: 'Storage unavailable' }, { status: 503 });
  }
}
