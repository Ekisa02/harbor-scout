import { NextRequest, NextResponse } from 'next/server';
import { parseScope, enforceSafety } from '@/lib/core/Scope';
import { Scanner } from '@/lib/core/Scanner';
import { Storage } from '@/lib/core/Storage';
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const scope = parseScope(body);
    enforceSafety(scope);
    const scanner = new Scanner();
    const report = await scanner.run(scope);
    const id = await Storage.saveReport(report);
    return NextResponse.json({ ok: true, id });
  } catch (e: any) {
    return NextResponse.json({ ok: false, error: e.message }, { status: 400 });
  }
}
