#!/usr/bin/env node
import { readFileSync, writeFileSync } from 'fs';
import { parseScope, enforceSafety } from '@/lib/core/Scope';
import { Scanner } from '@/lib/core/Scanner';

function parseArgs(argv: string[]) {
  const args: Record<string, string> = {};
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) { const [k, v] = a.slice(2).split('='); args[k] = v || argv[++i] || 'true'; }
  }
  return args;
}

(async () => {
  const args = parseArgs(process.argv);
  if (!args.scope) {
    console.error('Usage: harborscout --scope ./scope.json [--out report.json]');
    process.exit(1);
  }
  const raw = readFileSync(args.scope, 'utf8');
  const scope = parseScope(JSON.parse(raw));
  enforceSafety(scope);
  const scanner = new Scanner();
  const report = await scanner.run(scope);
  if (args.out) {
    writeFileSync(args.out, JSON.stringify(report, null, 2));
    console.log(`Report written to ${args.out}`);
  } else {
    console.log(JSON.stringify(report, null, 2));
  }
})().catch(e => { console.error('Error:', e.message); process.exit(1); });
