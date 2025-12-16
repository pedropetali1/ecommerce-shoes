'use client';

import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/store/cart-store';
import { useEffect, useState } from 'react';
import { useUIStore } from '@/store/ui-store';

export function Header() {
  const items = useCartStore((state) => state.items);
  const totalItems = useCartStore((state) => state.getTotalItems());
  const openCart = useUIStore((state) => state.openCart)
  
  // Hidratação segura (evita erro de disparidade servidor/cliente no localStorage)
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-2xl font-bold tracking-tighter">
          Niche<span className="text-blue-600">Store</span>.
        </Link>

        <button 
          onClick={openCart}
          className="relative rounded-full p-2 hover:bg-gray-100 transition-colors"
        >
          <ShoppingBag size={24} />
          {mounted && items.length > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
              {totalItems}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}