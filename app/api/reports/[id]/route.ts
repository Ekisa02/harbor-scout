import { NextRequest, NextResponse } from 'next/server';
import { Storage } from '@/lib/core/Storage';
export async function GET(_: NextRequest, { params }: { params: { id: string } }) {
  try {
    const report = await Storage.getReport(params.id);
    if (!report) return NextResponse.json({ ok: false, error: 'Not found' }, { status: 404 });
    return NextResponse.json({ ok: true, report });
  } catch (e: any) {
    return NextResponse.json({ ok: false, error: e.message }, { status: 400 });
  }
}
