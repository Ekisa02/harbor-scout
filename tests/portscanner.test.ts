import { checkPort } from '@/lib/core/PortScanner';

describe('PortScanner (dry-run)', () => {
  const OLD_ENV = process.env;
  beforeEach(() => { process.env = { ...OLD_ENV, DRY_RUN: '1' }; });
  afterAll(() => { process.env = OLD_ENV; });

  it('simulates ports', async () => {
    const res80 = await checkPort('127.0.0.1', 80);
    const res81 = await checkPort('127.0.0.1', 81);
    expect(res80.state).toBeDefined();
    expect(res81.state).toBeDefined();
  });
});
