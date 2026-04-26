export const metadata = {
  title: 'AuditMind — Professional CA Invoice Compliance Suite',
  description: 'Multi-agent GST invoice reconciliation for Indian Chartered Accountants. Powered by embedded Indian tax law.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, background: '#F8FAFC' }}>
        {children}
      </body>
    </html>
  );
}
