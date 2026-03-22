import './globals.css';

export const metadata = {
  title: 'LedgersCFO Compliance Tasks',
  description: 'Compliance task manager for LedgersCFO',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
