'use client';

import dynamic from 'next/dynamic';

const AuditMindCA = dynamic(
  () => import('../components/GoatedCAAssistant'),
  {
    ssr: false,
    loading: () => (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        background: '#F8FAFC',
        color: '#64748B',
        fontFamily: 'Inter, system-ui, sans-serif',
        flexDirection: 'column',
        gap: '12px',
      }}>
        <div style={{
          width: 40, height: 40, borderRadius: 8,
          background: '#2563EB',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 20,
        }}>🛡</div>
        <p style={{ fontSize: '14px', margin: 0, fontWeight: 500 }}>Loading AuditMind…</p>
      </div>
    ),
  }
);

export default function Home() {
  return <AuditMindCA />;
}
