import './globals.css';
import Providers from './providers';

export const metadata = {
  title: 'Meridian — Considered essentials for everyday life',
  description:
    'Shop premium apparel, footwear, electronics, and home goods at Meridian. Considered essentials, made to be worn in, not worn out.',
};

// Root layout stays minimal so the (storefront) and admin route groups can
// each define their own chrome (storefront navbar/footer vs. admin sidebar).
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
