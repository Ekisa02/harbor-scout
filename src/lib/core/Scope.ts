import { z } from 'zod';
import { env } from '@/lib/utils/env';
import { isDomainOrIP } from '@/lib/utils/validation';

export const ScopeSchema = z.object({
  allowlist: z.array(z.string()).min(1),
  excluded: z.array(z.string()).optional().default([]),
  ports: z.array(z.number().int().positive()).default([22, 80, 443]),
  authorization: z.object({ signer: z.string().optional().default(''), statement: z.string().optional().default('') }).optional().default({ signer: '', statement: '' }),
  dryRun: z.boolean().optional(),
  concurrency: z.number().int().positive().optional(),
  rateLimit: z.number().int().positive().optional()
});

export type Scope = z.infer<typeof ScopeSchema>;

export function validateScopeInput(input: unknown) {
  const parsed = ScopeSchema.parse(input);
  if (!parsed.allowlist.every(isDomainOrIP)) throw new Error('Allowlist must contain valid IPs or domains.');
  if (!parsed.excluded!.every(isDomainOrIP)) throw new Error('Excluded must contain valid IPs or domains.');
  return parsed;
}

export function parseScope(input: unknown): Scope {
  const base = validateScopeInput(input);
  return {
    ...base,
    dryRun: base.dryRun ?? env.DRY_RUN,
    concurrency: base.concurrency ?? env.CONCURRENCY,
    rateLimit: base.rateLimit ?? env.RATE_LIMIT
  };
}

export function enforceSafety(scope: Scope) {
  if (scope.allowlist.length === 0) throw new Error('Allowlist is required.');
  if (!scope.allowlist.every(isDomainOrIP)) throw new Error('Invalid allowlist entries.');
  if (env.SAFE_MODE) {
    const uniquePorts = new Set(scope.ports);
    if (uniquePorts.size > 200) throw new Error('Too many ports for safe mode.');
  }
  if (!scope.dryRun && env.AUTHORIZATION_REQUIRED) {
    const signerOk = !!scope.authorization?.signer && !!env.AUTHORIZED_SIGNER && scope.authorization.signer === env.AUTHORIZED_SIGNER;
    const stmtOk = !!scope.authorization?.statement && !!env.AUTHORIZATION_STATEMENT && scope.authorization.statement === env.AUTHORIZATION_STATEMENT;
    if (!signerOk || !stmtOk) throw new Error('Live scans require matching AUTHORIZATION_SIGNER and AUTHORIZATION_STATEMENT.');
  }
}
