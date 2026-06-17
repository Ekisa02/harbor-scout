export function isDomainOrIP(value: string): boolean {
  const ipV4 = /^(\d{1,3}\.){3}\d{1,3}$/;
  const ipV6 = /^[0-9a-f:]+$/i; // simple check
  const domain = /^(?=.{1,253}$)(?!-)[A-Za-z0-9-]{1,63}(?<!-)(\.[A-Za-z0-9-]{1,63})+$/;
  return ipV4.test(value) || ipV6.test(value) || domain.test(value) || value === 'localhost';
}
