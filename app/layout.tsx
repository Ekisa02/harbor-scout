import './globals.css';
import React from 'react';
export const metadata = { title: 'Harbor Scout', description: 'Ethical, scope-aware pentesting orchestrator' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui', margin: 0, padding: 0, background: '#0f172a', color: '#e2e8f0' }}>
        <div style={{ maxWidth: 980, margin: '0 auto', padding: 24 }}>
          <header style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <img src="/logo.svg" alt="Harbor Scout" width={36} height={36} />
            <h1>Harbor Scout</h1>
          </header>
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}
