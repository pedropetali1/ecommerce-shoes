import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

// Função auxiliar para combinar classes do Tailwind (útil depois)
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Formatador de Moeda
export function formatCurrency(amount: number | string) {
  const value = typeof amount === 'string' ? parseFloat(amount) : amount;
  
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}