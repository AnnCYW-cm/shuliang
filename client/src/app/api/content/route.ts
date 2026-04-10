import { NextRequest, NextResponse } from 'next/server';
import { getContents, saveContents } from '@/lib/store';
import { randomUUID } from 'crypto';

// GET /api/content — list with filters
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const status = searchParams.get('status');
  const track = searchParams.get('track');
  const search = searchParams.get('search');
  const page = parseInt(searchParams.get('page') || '1');
  const pageSize = 20;

  let items = getContents();
  if (status && status !== 'all') items = items.filter(c => c.status === status);
  if (track && track !== 'all') items = items.filter(c => c.track === track);
  if (search) {
    const q = search.toLowerCase();
    items = items.filter(c => c.title.toLowerCase().includes(q) || c.body?.toLowerCase().includes(q));
  }

  const total = items.length;
  const start = (page - 1) * pageSize;
  const paged = items.slice(start, start + pageSize);

  return NextResponse.json({ items: paged, total, page, page_size: pageSize });
}

// POST /api/content — create
export async function POST(req: NextRequest) {
  const data = await req.json();
  const contents = getContents();
  const now = new Date().toISOString();

  const newContent = {
    id: randomUUID(),
    user_id: 'demo-user-001',
    title: data.title || '无标题',
    body: data.body || null,
    tags: data.tags || [],
    track: data.track || 'lifestyle',
    style: data.style || null,
    topic: data.topic || null,
    ai_generated: data.ai_generated || false,
    ai_titles: data.ai_titles || [],
    ai_cover_suggestion: data.ai_cover_suggestion || null,
    cover_image_url: null,
    cover_template_id: null,
    cover_canvas_json: null,
    status: 'draft' as const,
    planned_publish_date: data.planned_publish_date || null,
    published_at: null,
    created_at: now,
    updated_at: now,
  };

  contents.unshift(newContent);
  saveContents(contents);

  return NextResponse.json(newContent, { status: 201 });
}
