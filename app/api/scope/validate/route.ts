import { NextRequest, NextResponse } from 'next/server';
import { validateScopeInput } from '@/lib/core/Scope';
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = validateScopeInput(body);
    return NextResponse.json({ ok: true, result });
  } catch (e: any) {
    return NextResponse.json({ ok: false, error: e.message }, { status: 400 });
  }
}
