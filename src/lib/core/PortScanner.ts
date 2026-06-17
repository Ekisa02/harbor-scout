import net from 'net';
import { env } from '@/lib/utils/env';

export type PortResult = { port: number; state: 'open' | 'closed' | 'filtered'; };

export async function checkPort(host: string, port: number, timeoutMs = env.CONNECT_TIMEOUT_MS): Promise<PortResult> {
  if (env.DRY_RUN) {
    const open = [80, 443, 22].includes(port);
    return { port, state: open ? 'open' : 'closed' };
  }
  return new Promise((resolve) => {
    const socket = new net.Socket();
    let settled = false;
    const onDone = (res: PortResult) => { if (!settled) { settled = true; socket.destroy(); resolve(res); } };
    const timer = setTimeout(() => onDone({ port, state: 'filtered' }), timeoutMs);
    socket.connect(port, host, () => { clearTimeout(timer); onDone({ port, state: 'open' }); });
    socket.once('error', () => { clearTimeout(timer); onDone({ port, state: 'closed' }); });
  });
}
