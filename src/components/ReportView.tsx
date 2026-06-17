import React from 'react';
export default function ReportView({ report }: { report: any }) {
  return (
    <div>
      <h3>Report</h3>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{JSON.stringify(report, null, 2)}</pre>
    </div>
  );
}
