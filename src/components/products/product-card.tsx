'use client'

import Image from 'next/image';
import { Product } from '@prisma/client';
import { formatCurrency } from '@/lib/utils';
import { ShoppingCart } from 'lucide-react';
import { useCartStore } from '@/store/cart-store';
import { useUIStore } from '@/store/ui-store';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const openCart = useUIStore((state) => state.openCart)

  const handleAddToCart = () => {
    addItem(product);
    openCart();
  }

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-all hover:shadow-md">
      
      {/* Área da Imagem (MANTENHA A SUA VERSÃO QUE FUNCIONOU - Image ou img) */}
      <div className="relative aspect-square overflow-hidden bg-gray-100">
         <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-gray-500">{product.description}</p>
        
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xl font-bold text-gray-900">
            {formatCurrency(product.price.toString())}
          </span>
          
          <button 
            onClick={handleAddToCart} // <--- Adiciona o evento de clique
            className="flex items-center gap-2 rounded-full bg-black px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-800 disabled:opacity-50 active:scale-95"
            disabled={product.stock === 0}
          >
            <ShoppingCart size={16} />
            {product.stock > 0 ? 'Adicionar' : 'Esgotado'}
          </button>
        </div>
      </div>
    </div>
  );
}