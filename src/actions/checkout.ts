'use server';

import { Stripe } from 'stripe';
import { prisma } from '@/lib/prisma';
import { CartItem } from '@/store/cart-store';

export async function createCheckoutSession(items: CartItem[]) {
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: '2025-12-15.clover', // ou a versão mais recente que o VS Code sugerir
  });

  if (!items.length) {
    throw new Error('O carrinho está vazio.');
  }

  // 1. Cria o Pedido no Banco de Dados (Status: PENDING)
  // Isso é crucial para termos um registro antes mesmo do pagamento.
  let totalAmount = 0;
  items.forEach((item) => {
    totalAmount += Number(item.price) * item.quantity;
  });

  const order = await prisma.order.create({
    data: {
      totalAmount,
      status: 'PENDING',
      items: {
        create: items.map((item) => ({
          productId: item.id,
          quantity: item.quantity,
          price: item.price, // Congela o preço no momento da compra
        })),
      },
    },
  });

  // 2. Prepara os itens para o formato do Stripe
  const lineItems = items.map((item) => ({
    price_data: {
      currency: 'eur', // ou 'brl'
      product_data: {
        name: item.name,
        images: [item.image], // Stripe mostra a imagem no checkout!
      },
      unit_amount: Math.round(Number(item.price) * 100), // Stripe trabalha com centavos!
    },
    quantity: item.quantity,
  }));

  // 3. Cria a Sessão no Stripe
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: lineItems,
    metadata: {
      orderId: order.id, // Guardamos o ID do pedido para usar no Webhook depois
    },
    success_url: `${process.env.NEXT_PUBLIC_URL || 'http://localhost:3000'}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_URL || 'http://localhost:3000'}/`,
  });

  // 4. Retorna a URL para o Frontend redirecionar
  return { url: session.url };
}