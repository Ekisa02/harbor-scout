export class RateLimiter {
  private interval: number;
  private tokens: number;
  private capacity: number;
  private queue: (() => void)[] = [];
  private timer: NodeJS.Timeout;

  constructor(rps: number) {
    this.capacity = Math.max(1, rps);
    this.tokens = this.capacity;
    this.interval = 1000 / this.capacity;
    this.timer = setInterval(() => {
      this.tokens = Math.min(this.capacity, this.tokens + 1);
      this.flush();
    }, this.interval);
    this.timer.unref?.();
  }

  private flush() {
    while (this.tokens > 0 && this.queue.length) {
      this.tokens--;
      const fn = this.queue.shift();
      fn && fn();
    }
  }

  public async acquire(): Promise<void> {
    if (this.tokens > 0) {
      this.tokens--; return;
    }
    return new Promise(resolve => this.queue.push(resolve));
  }

  public stop() { clearInterval(this.timer); }
}
