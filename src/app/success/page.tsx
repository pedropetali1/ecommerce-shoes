import Link from 'next/link';
import { CheckCircle } from 'lucide-react';

export default function SuccessPage() {
  // Nota: Num cenário real, validaríamos o session_id aqui para segurança extra
  // ou limparíamos o carrinho (vamos fazer isso via Zustand depois)
  
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <div className="mb-4 rounded-full bg-green-100 p-3 text-green-600">
        <CheckCircle size={48} />
      </div>
      <h1 className="text-3xl font-bold text-gray-900">Pagamento Confirmado!</h1>
      <p className="mt-2 text-lg text-gray-600">
        Obrigado pela sua compra. Enviamos um e-mail com os detalhes.
      </p>
      
      <Link 
        href="/"
        className="mt-8 rounded-full bg-black px-6 py-3 font-semibold text-white transition hover:bg-gray-800"
      >
        Voltar à Loja
      </Link>
    </div>
  );
}