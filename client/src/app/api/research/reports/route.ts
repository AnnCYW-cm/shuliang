import { NextRequest, NextResponse } from 'next/server';
import { getReports } from '@/lib/store';

// GET /api/research/reports
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const reportType = searchParams.get('report_type');

  let reports = getReports();
  if (reportType) reports = reports.filter(r => r.report_type === reportType);

  return NextResponse.json({ items: reports, total: reports.length });
}
