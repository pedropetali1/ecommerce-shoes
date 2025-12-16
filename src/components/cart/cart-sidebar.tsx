'use client';

import { X, Plus, Minus, Trash2 } from 'lucide-react';
import { useCartStore } from '@/store/cart-store';
import { useUIStore } from '@/store/ui-store';
import { formatCurrency } from '@/lib/utils';
import Image from 'next/image';
import { createCheckoutSession } from '@/actions/checkout';
import { useState } from 'react';
import { Loader2 } from 'lucide-react';

export function CartSidebar() {
  const { isCartOpen, closeCart } = useUIStore();
  const { items, removeItem, updateQuantity, getTotalPrice } = useCartStore();
  const [isLoading, setIsLoading] = useState(false);

  const handleCheckout = async () => {
    try {
      setIsLoading(true)
      const result = await createCheckoutSession(items)

      if (result?.url) {
        window.location.href = result.url
      }
    } catch (error) {
      console.error(error);
      alert('Erro ao criar checkout. Tente novamente.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      {/* Overlay Escuro (Fundo) */}
      <div 
        className={`fixed inset-0 z-50 bg-black/50 transition-opacity duration-300 ${
          isCartOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        onClick={closeCart}
      />

      {/* Gaveta Lateral */}
      <div
        className={`fixed right-0 top-0 z-50 h-full w-full max-w-md transform bg-white shadow-xl transition-transform duration-300 ease-in-out ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex h-full flex-col">
          {/* Cabeçalho do Carrinho */}
          <div className="flex items-center justify-between border-b px-4 py-3">
            <h2 className="text-lg font-semibold">Seu Carrinho</h2>
            <button onClick={closeCart} className="p-2 hover:bg-gray-100 rounded-full">
              <X size={20} />
            </button>
          </div>

          {/* Lista de Itens (Scrollável) */}
          <div className="flex-1 overflow-y-auto p-4">
            {items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-gray-500">
                <p>Seu carrinho está vazio.</p>
                <button 
                  onClick={closeCart}
                  className="mt-4 text-sm font-medium text-black underline underline-offset-4"
                >
                  Continuar Comprando
                </button>
              </div>
            ) : (
              <ul className="space-y-6">
                {items.map((item) => (
                  <li key={item.id} className="flex gap-4">
                    {/* Imagem Pequena */}
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md border border-gray-200">
                      {/* Lembre-se: Use <Image> ou <img> conforme funcionou para você antes */}
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="h-full w-full object-cover"
                      />
                    </div>

                    {/* Detalhes */}
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <h3 className="text-sm font-medium text-gray-900">{item.name}</h3>
                        <p className="text-sm text-gray-500">{formatCurrency(item.price.toString())}</p>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        {/* Controles de Quantidade */}
                        <div className="flex items-center rounded-md border border-gray-300">
                          <button 
                            onClick={() => updateQuantity(item.id, 'decrease')}
                            className="p-1 hover:bg-gray-100 disabled:opacity-50"
                            disabled={item.quantity <= 1}
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-8 text-center text-sm">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, 'increase')}
                            className="p-1 hover:bg-gray-100"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        {/* Botão Remover */}
                        <button 
                          onClick={() => removeItem(item.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Rodapé (Total e Checkout) */}
          {items.length > 0 && (
            <div className="border-t border-gray-200 p-4">
              <div className="mb-4 flex justify-between text-base font-medium text-gray-900">
                <p>Subtotal</p>
                <p>{formatCurrency(getTotalPrice())}</p>
              </div>
              <p className="mb-4 text-xs text-gray-500">
                Frete e impostos calculados no checkout.
              </p>
              <button
                className="w-full rounded-md bg-black px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-gray-800"
                onClick={handleCheckout}
                disabled={isLoading}
              >
                {isLoading ? <Loader2 className='animate-spin' /> : 'Finalizar Compra'}
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}