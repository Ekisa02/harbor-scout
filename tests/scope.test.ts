import { parseScope, enforceSafety } from '@/lib/core/Scope';

describe('Scope safety', () => {
  const OLD_ENV = process.env;
  beforeEach(() => { process.env = { ...OLD_ENV, DRY_RUN: '1', AUTHORIZATION_REQUIRED: '1', AUTHORIZED_SIGNER: 'A', AUTHORIZATION_STATEMENT: 'B' }; });
  afterAll(() => { process.env = OLD_ENV; });

  it('rejects empty allowlist', () => {
    expect(() => parseScope({ allowlist: [] })).toThrow();
  });

  it('dry-run does not require authorization', () => {
    const scope = parseScope({ allowlist: ['127.0.0.1'] });
    expect(() => enforceSafety(scope)).not.toThrow();
  });

  it('live scan requires matching authorization', () => {
    const s = parseScope({ allowlist: ['127.0.0.1'], dryRun: false, authorization: { signer: 'WRONG', statement: 'WRONG' } });
    expect(() => enforceSafety(s)).toThrow();
  });
});
