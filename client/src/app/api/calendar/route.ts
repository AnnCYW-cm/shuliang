import { NextRequest, NextResponse } from 'next/server';
import { getContents } from '@/lib/store';

// GET /api/calendar?year=2026&month=2
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const year = parseInt(searchParams.get('year') || String(new Date().getFullYear()));
  const month = parseInt(searchParams.get('month') || String(new Date().getMonth() + 1));

  const contents = getContents();
  const filtered = contents.filter(c => {
    if (c.planned_publish_date) {
      const d = new Date(c.planned_publish_date);
      if (d.getFullYear() === year && d.getMonth() + 1 === month) return true;
    }
    if (c.published_at) {
      const d = new Date(c.published_at);
      if (d.getFullYear() === year && d.getMonth() + 1 === month) return true;
    }
    return false;
  });

  return NextResponse.json(filtered);
}
