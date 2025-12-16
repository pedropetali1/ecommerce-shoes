import { prisma } from '@/lib/prisma';
import { ProductCard } from '@/components/products/product-card';

export default async function Home() {
  
  const products = await prisma.product.findMany({
    orderBy: {
      createdAt: 'desc',
    },
  });

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      
      {/* Cabeçalho */}
      <div className="mb-8 flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
          Últimos Lançamentos
        </h1>
        <p className="text-gray-500">
          Encontre os melhores equipamentos para o seu setup e estilo.
        </p>
      </div>

      {/* Grid de Produtos */}
      {products.length === 0 ? (
        <div className="py-20 text-center text-gray-500">
          Nenhum produto encontrado. Verifique o seu banco de dados.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product:any) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}