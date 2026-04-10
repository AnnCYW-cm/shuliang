import { NextRequest, NextResponse } from 'next/server';
import { getContents } from '@/lib/store';

// GET /api/content/[id]/copy-data
export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const contents = getContents();
  const item = contents.find(c => c.id === params.id);
  if (!item) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  const tags_formatted = item.tags.map(t => `#${t}`).join(' ');
  // body_with_tags: 正文 + 标签，直接粘贴到小红书正文区
  const bodyText = item.body || '';
  const body_with_tags = tags_formatted
    ? `${bodyText}\n\n${tags_formatted}`
    : bodyText;

  return NextResponse.json({
    title: item.title,
    body: bodyText,
    tags: item.tags,
    tags_formatted,
    // full_text: 正文+标签（不含标题，因为小红书标题是单独输入框）
    full_text: body_with_tags,
  });
}
