import { NextRequest, NextResponse } from 'next/server';
import { getContents, saveContents } from '@/lib/store';

// GET /api/content/[id]
export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const contents = getContents();
  const item = contents.find(c => c.id === params.id);
  if (!item) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(item);
}

// PUT /api/content/[id]
export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const data = await req.json();
  const contents = getContents();
  const idx = contents.findIndex(c => c.id === params.id);
  if (idx === -1) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  contents[idx] = { ...contents[idx], ...data, updated_at: new Date().toISOString() };
  saveContents(contents);

  return NextResponse.json(contents[idx]);
}

// DELETE /api/content/[id]
export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  let contents = getContents();
  const exists = contents.some(c => c.id === params.id);
  if (!exists) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  contents = contents.filter(c => c.id !== params.id);
  saveContents(contents);

  return new NextResponse(null, { status: 204 });
}
