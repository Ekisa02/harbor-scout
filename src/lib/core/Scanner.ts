import { Scope } from './Scope';
import { RateLimiter } from './RateLimiter';
import { checkPort } from './PortScanner';
import { grabBanner } from './BannerGrabber';
import { enrich, guessService } from './NvdClient';
import { Report, disclaimerText } from './Report';

export class Scanner {
  async run(scope: Scope): Promise<Report> {
    const limiter = new RateLimiter(scope.rateLimit || 10);
    const hosts = scope.allowlist.filter(h => !scope.excluded?.includes(h));
    const results: Report['hosts'] = [];

    for (const host of hosts) {
      const portResults = await Promise.all(scope.ports.map(async (port) => {
        await limiter.acquire();
        const pr = await checkPort(host, port);
        let banner: string | null = null;
        if (pr.state === 'open') {
          await limiter.acquire();
          banner = await grabBanner(host, port);
        }
        const service = guessService(port, banner);
        const enr = enrich(service);
        return { port: pr.port, state: pr.state, banner, service, enrichment: enr?.references };
      }));
      results.push({ host, findings: portResults });
    }

    limiter.stop();
    const report: Report = {
      generatedAt: new Date().toISOString(),
      dryRun: !!scope.dryRun,
      scope: { allowlist: scope.allowlist, excluded: scope.excluded || [], ports: scope.ports },
      hosts: results,
      disclaimer: disclaimerText()
    };
    return report;
  }
}
