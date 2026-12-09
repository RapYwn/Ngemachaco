import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { calculateShipping } from '@/lib/utils'

interface RequestedItem {
  productId: string
  quantity: number
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { customerName, email, address, items } = body

    if (
      typeof customerName !== 'string' ||
      !customerName.trim() ||
      typeof email !== 'string' ||
      !email.trim() ||
      typeof address !== 'string' ||
      !address.trim() ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const parsedItems: RequestedItem[] = []
    for (const item of items) {
      if (
        !item ||
        typeof item.productId !== 'string' ||
        !item.productId.trim() ||
        typeof item.quantity !== 'number' ||
        !Number.isInteger(item.quantity) ||
        item.quantity <= 0
      ) {
        return NextResponse.json({ error: 'Invalid order item' }, { status: 400 })
      }
      parsedItems.push({ productId: item.productId.trim(), quantity: item.quantity })
    }

    const productIds = Array.from(new Set(parsedItems.map((i) => i.productId)))
    const dbProducts = await prisma.product.findMany({
      where: { id: { in: productIds } },
      select: { id: true, price: true },
    })

    const priceById = new Map(dbProducts.map((p) => [p.id, p.price]))
    if (priceById.size !== productIds.length) {
      return NextResponse.json({ error: 'One or more products were not found' }, { status: 400 })
    }

    // Aggregate quantities per productId so @@unique([orderId, productId]) never collides.
    const qtyById = new Map<string, number>()
    for (const item of parsedItems) {
      qtyById.set(item.productId, (qtyById.get(item.productId) ?? 0) + item.quantity)
    }

    const authoritativeItems = Array.from(qtyById.entries()).map(([productId, quantity]) => ({
      productId,
      quantity,
      price: priceById.get(productId)!,
    }))

    const subtotal = authoritativeItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const shipping = calculateShipping(subtotal)
    const totalAmount = subtotal + shipping

    const order = await prisma.order.create({
      data: {
        customerName: customerName.trim(),
        email: email.trim(),
        address: address.trim(),
        totalAmount,
        items: JSON.stringify(authoritativeItems),
        orderItems: {
          create: authoritativeItems,
        },
      },
      include: {
        orderItems: {
          include: {
            product: true,
          },
        },
      },
    })

    return NextResponse.json(order, { status: 201 })
  } catch (error) {
    console.error('Failed to create order:', error)
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 })
  }
}
