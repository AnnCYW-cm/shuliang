import { NextRequest, NextResponse } from 'next/server';
import { getContents, saveContents } from '@/lib/store';

// PUT /api/content/[id]/status
export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const { status } = await req.json();
  const contents = getContents();
  const idx = contents.findIndex(c => c.id === params.id);
  if (idx === -1) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  contents[idx] = {
    ...contents[idx],
    status,
    published_at: status === 'published' ? new Date().toISOString() : contents[idx].published_at,
    updated_at: new Date().toISOString(),
  };
  saveContents(contents);

  return NextResponse.json(contents[idx]);
}
