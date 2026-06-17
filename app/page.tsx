import React, { Suspense } from 'react';
import ScopeForm from '@/components/ScopeForm';
import ScanTable from '@/components/ScanTable';
export default function Page() {
  return (
    <div>
      <p>Ethics-first, scope-aware automated pentesting. Dry-run by default.</p>
      <Suspense>
        <ScopeForm />
      </Suspense>
      <hr style={{ margin: '24px 0', borderColor: '#334155' }} />
      <Suspense>
        <ScanTable />
      </Suspense>
    </div>
  );
}
