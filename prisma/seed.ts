const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  // Limpa o banco antes de popular (opcional, mas bom para testes)
  await prisma.orderItem.deleteMany()
  await prisma.order.deleteMany()
  await prisma.product.deleteMany()

  console.log('🌱 Iniciando Seed...')

  await prisma.product.createMany({
    data: [
      {
        name: 'Nike Air Max 90',
        description: 'Conforto e estilo clássico para o dia a dia.',
        price: 599.90,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80',
        stock: 10
      },
      {
        name: 'Adidas Ultraboost',
        description: 'Performance máxima para suas corridas.',
        price: 799.90,
        image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=800&q=80',
        stock: 5
      },
      {
        name: 'Puma RS-X',
        description: 'Design retrô com tecnologia moderna.',
        price: 450.00,
        image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&q=80',
        stock: 8
      },
      {
        name: 'New Balance 550',
        description: 'O queridinho do streetwear.',
        price: 649.90,
        image: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800&q=80',
        stock: 0 // Sem estoque (para testar UI de indisponível)
      }
    ]
  })

  console.log('✅ Seed finalizado com sucesso!')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })