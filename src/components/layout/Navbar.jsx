'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { Heart, ShoppingBag, User, Menu, X } from 'lucide-react';
import useAuth from '@/hooks/useAuth';
import useCart from '@/hooks/useCart';
import { toggleMobileMenu, closeMobileMenu } from '@/store/slices/uiSlice';
import SearchBar from '@/components/layout/SearchBar';
import MegaMenu from '@/components/layout/MegaMenu';
import { cx } from '@/lib/format';

const NAV_LINKS = [
  { label: 'Men', href: '/products?category=men' },
  { label: 'Women', href: '/products?category=women' },
  { label: 'Kids', href: '/products?category=kids' },
  { label: 'Home & Living', href: '/products?category=home-living' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const dispatch = useDispatch();
  const pathname = usePathname();
  const { isAuthenticated, user } = useAuth();
  const { itemCount } = useCart();
  const wishlistCount = useSelector((state) => state.wishlist.wishlist.products?.length || 0);
  const isMobileMenuOpen = useSelector((state) => state.ui.isMobileMenuOpen);
  const isBlogActive = pathname === '/blog' || pathname.startsWith('/blog/');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cx(
        'sticky top-0 z-40 border-b bg-primary/95 backdrop-blur transition-shadow duration-300',
        scrolled ? 'border-primary-dark shadow-soft' : 'border-transparent'
      )}
    >
      <div className="container flex h-16 items-center justify-between gap-4 lg:h-20">
        <button
          className="p-1.5 text-white lg:hidden"
          onClick={() => dispatch(toggleMobileMenu())}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <Link href="/" className="font-display text-2xl tracking-tight text-white">
          Meridian
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          <MegaMenu label="Shop" />
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm text-white/75 transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/blog"
            className={cx(
              'relative text-sm transition-colors after:absolute after:-bottom-1.5 after:left-0 after:right-0 after:h-0.5 after:rounded-full after:transition-colors',
              isBlogActive
                ? 'font-medium text-white after:bg-accent'
                : 'text-white/75 hover:text-white after:bg-transparent'
            )}
          >
            Blog
          </Link>
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <SearchBar />

          <Link
            href="/account/wishlist"
            className="relative rounded-full p-2 text-white/80 hover:bg-white/10 hover:text-white"
            aria-label="Wishlist"
          >
            <Heart className="h-[18px] w-[18px]" />
            {wishlistCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-medium text-white">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link
            href="/cart"
            className="relative rounded-full p-2 text-white/80 hover:bg-white/10 hover:text-white"
            aria-label="Cart"
          >
            <ShoppingBag className="h-[18px] w-[18px]" />
            {itemCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-white text-[10px] font-medium text-primary">
                {itemCount}
              </span>
            )}
          </Link>

          <Link
            href={isAuthenticated ? '/account' : '/login'}
            className="rounded-full p-2 text-white/80 hover:bg-white/10 hover:text-white"
            aria-label="Account"
          >
            <User className="h-[18px] w-[18px]" />
          </Link>
        </div>
      </div>

      {isMobileMenuOpen && (
        <nav className="border-t border-primary-dark bg-primary px-5 py-4 lg:hidden">
          <ul className="flex flex-col gap-1">
            <li>
              <Link
                href="/products"
                onClick={() => dispatch(closeMobileMenu())}
                className="block py-2.5 text-base text-white"
              >
                Shop
              </Link>
            </li>
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={() => dispatch(closeMobileMenu())}
                  className="block py-2.5 text-base text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/blog"
                onClick={() => dispatch(closeMobileMenu())}
                className={cx(
                  'block py-2.5 text-base',
                  isBlogActive ? 'font-semibold text-accent-light' : 'text-white'
                )}
              >
                Blog
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
