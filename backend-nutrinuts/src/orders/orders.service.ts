import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import { CreateOrderDto } from './dto/create-order.dto'
import { ConfirmPaymentDto } from './dto/confirm-payment.dto'
const Stripe = require('stripe').default || require('stripe')

@Injectable()
export class OrdersService {
 private stripe: any;

  constructor(private prisma: PrismaService) {
   this.stripe = new Stripe (process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2024-06-20',
})
}
    

  async create(dto: CreateOrderDto) {
    // 1 — create Stripe PaymentIntent
    const paymentIntent = await this.stripe.paymentIntents.create({
      amount: Math.round(dto.total * 100), // paise
      currency: 'inr',
      metadata: {
        userId: dto.userId,
        customerEmail: dto.email,
        customerName: `${dto.firstName} ${dto.lastName}`,
      },
    })

    // 2 — save PENDING order + Payment record to Neon
    const order = await this.prisma.order.create({
      data: {
        userId: dto.userId,
        firstName: dto.firstName,
        lastName: dto.lastName,
        email: dto.email,
        phone: dto.phone,
        address: dto.address,
        city: dto.city,
        state: dto.state,
        zip: dto.zip,
        subtotal: dto.subtotal,
        tax: dto.tax,
        total: dto.total,
        stripePaymentIntentId: paymentIntent.id,
        items: {
          create: dto.items.map(item => ({
            productId: item.productId,
            productName: item.productName,
            weight: item.weight,
            price: item.price,
            quantity: item.quantity,
            image: item.image,
          })),
        },
        payments: {
          create: {
            stripePaymentIntentId: paymentIntent.id,
            amount: dto.total,
            currency: 'INR',
            status: 'CREATED',
          },
        },
      },
      include: { items: true },
    })

    return {
      orderId: order.id,
      clientSecret: paymentIntent.client_secret,
    }
  }

  async confirmPayment(dto: ConfirmPaymentDto) {
    // 1 — retrieve PaymentIntent from Stripe to verify status
    const paymentIntent = await this.stripe.paymentIntents.retrieve(
      dto.stripePaymentIntentId
    )

    if (paymentIntent.status !== 'succeeded') {
      // record failed attempt
      await this.prisma.payment.updateMany({
        where: { stripePaymentIntentId: dto.stripePaymentIntentId },
        data: {
          status: 'FAILED',
          failureReason: `Payment status: ${paymentIntent.status}`,
        },
      })
      throw new BadRequestException('Payment not completed')
    }

    // 2 — update Payment record to SUCCEEDED
    await this.prisma.payment.updateMany({
      where: { stripePaymentIntentId: dto.stripePaymentIntentId },
      data: {
        stripePaymentId: paymentIntent.latest_charge as string,
        status: 'SUCCEEDED',
        succeededAt: new Date(),
      },
    })

    // 3 — update Order to CONFIRMED
    const order = await this.prisma.order.update({
      where: { id: dto.orderId },
      data: {
        status: 'CONFIRMED',
        stripePaymentId: paymentIntent.latest_charge as string,
        paidAt: new Date(),
      },
      include: { items: true, payments: true },
    })

    return order
  }

  findOne(id: string) {
    return this.prisma.order.findUnique({
      where: { id },
      include: { items: true, payments: true },
    })
  }

  findAllByUser(userId: string) {
    return this.prisma.order.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: { items: true },
    })
  }

  findAll() {
    return this.prisma.order.findMany({
      orderBy: { createdAt: 'desc' },
      include: { items: true, payments: true },
    })
  }

  async updateStatus(id: string, status: string) {
    const order = await this.prisma.order.findUnique({ where: { id } })
    if (!order) throw new NotFoundException(`Order ${id} not found`)
    return this.prisma.order.update({
      where: { id },
      data: { status: status as any },
    })
  }

  findAllPayments() {
    return this.prisma.payment.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        order: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            total: true,
            status: true,
          },
        },
      },
    })
  }



  async getCustomers() {
  const orders = await this.prisma.order.findMany({
    orderBy: { createdAt: 'desc' },
    select: {
      userId: true,
      firstName: true,
      lastName: true,
      email: true,
      phone: true,
      total: true,
      createdAt: true,
    },
  })

  const customerMap = new Map<string, {
    userId: string
    firstName: string
    lastName: string
    email: string
    phone: string
    orderCount: number
    totalSpent: number
    lastOrderDate: string
  }>()

  for (const order of orders) {
    if (customerMap.has(order.userId)) {
      const existing = customerMap.get(order.userId)!
      existing.orderCount++
      existing.totalSpent += order.total
    } else {
      customerMap.set(order.userId, {
        userId: order.userId,
        firstName: order.firstName,
        lastName: order.lastName,
        email: order.email,
        phone: order.phone,
        orderCount: 1,
        totalSpent: order.total,
        lastOrderDate: order.createdAt.toISOString(),
      })
    }
  }

  return Array.from(customerMap.values())
    .sort((a, b) => b.totalSpent - a.totalSpent)
}
}