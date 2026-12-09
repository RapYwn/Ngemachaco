import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { PRODUCT_CATEGORIES } from '@/lib/types'

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      where: {
        category: {
          in: [...PRODUCT_CATEGORIES],
        },
      },
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json(products)
  } catch (error) {
    console.error('Failed to fetch products:', error)
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 })
  }
}
