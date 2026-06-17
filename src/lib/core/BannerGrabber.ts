import net from 'net';
import { env } from '@/lib/utils/env';

export async function grabBanner(host: string, port: number): Promise<string | null> {
  if (env.DRY_RUN) return null;
  return new Promise((resolve) => {
    const socket = new net.Socket();
    let buffer = Buffer.alloc(0);
    const timer = setTimeout(() => { socket.destroy(); resolve(buffer.length ? buffer.toString('utf8', 0, Math.min(64, buffer.length)) : null); }, env.BANNER_TIMEOUT_MS);
    socket.connect(port, host, () => {
      // Passive read only; no protocol handshakes here.
    });
    socket.on('data', (chunk) => {
      buffer = Buffer.concat([buffer, chunk]);
      if (buffer.length > 64) { clearTimeout(timer); socket.destroy(); resolve(buffer.toString('utf8', 0, 64)); }
    });
    socket.on('error', () => { clearTimeout(timer); resolve(null); });
    socket.on('close', () => { clearTimeout(timer); resolve(buffer.length ? buffer.toString('utf8', 0, Math.min(64, buffer.length)) : null); });
  });
}
