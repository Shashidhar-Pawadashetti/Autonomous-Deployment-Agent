import './globals.css';

export const metadata = {
  title: 'Self-Healing DevOps Dashboard',
  description: 'Autonomous deployment and recovery system',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}