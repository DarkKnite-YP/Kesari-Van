import './globals.css';
import Navigation from '../components/Navigation';

export const metadata = {
  title: 'Kesari Van | The Living Orchard',
  description: 'An unforgettable orchard experience that reconnects generations with nature.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navigation />
        <main>{children}</main>
      </body>
    </html>
  );
}
