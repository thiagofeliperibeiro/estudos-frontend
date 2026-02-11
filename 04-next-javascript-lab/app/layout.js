export const metadata = {
  title: 'Next JavaScript Lab',
  description: 'Fundamentos de JavaScript aplicados em React e Next'
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body style={{ fontFamily: 'Segoe UI, sans-serif', margin: 0, padding: '1rem', background: '#f8fafc' }}>
        {children}
      </body>
    </html>
  );
}
