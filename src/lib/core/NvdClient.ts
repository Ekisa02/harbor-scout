export type Enrichment = { service: string; references: { label: string; url: string }[] };

const SERVICE_HINTS: Record<string, string[]> = {
  http: ['web server', 'http', 'nginx', 'apache'],
  https: ['https'],
  ssh: ['ssh'],
  smtp: ['smtp', 'mail'],
  rdp: ['rdp'],
};

export function guessService(port: number, banner: string | null): string {
  if (banner) {
    const b = banner.toLowerCase();
    if (b.includes('ssh')) return 'ssh';
    if (b.includes('http') || b.includes('nginx') || b.includes('apache')) return 'http';
    if (b.includes('smtp')) return 'smtp';
  }
  if (port === 443 || port === 8443) return 'https';
  if (port === 80 || port === 8080) return 'http';
  if (port === 22) return 'ssh';
  if (port === 25) return 'smtp';
  if (port === 3389) return 'rdp';
  return 'unknown';
}

export function enrich(service: string): Enrichment | null {
  if (service === 'unknown') return null;
  const keywords = SERVICE_HINTS[service] || [service];
  const q = encodeURIComponent(keywords.join(' '));
  return {
    service,
    references: [
      { label: 'NVD Search', url: `https://nvd.nist.gov/vuln/search/results?query=${q}` },
      { label: 'CVE Trends', url: `https://cvetrends.com/search?search=${q}` }
    ]
  };
}
