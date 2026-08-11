import { Injectable, NotFoundException } from '@nestjs/common'
import { CreateProductDto } from './dto/create-product.dto'
import { UpdateProductDto } from './dto/update-product.dto'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class ProductService {
  constructor(private readonly prisma: PrismaService) {}

  create(data: CreateProductDto) {
    return this.prisma.product.create({
      data: {
        ...data,
        purchaseDate: new Date(data.purchaseDate),
        benefits: data.benefits ?? [],
        isNew: data.isNew ?? false,
        isSale: data.isSale ?? false,
      },
    })
  }

  findAll(category?: string) {
    return this.prisma.product.findMany({
      where: category ? { category } : undefined,
      orderBy: { createdAt: 'desc' },
      include: {
        reviews: { select: { rating: true } },
      },
    })
  }

  findOne(id: string) {
    return this.prisma.product.findUnique({
      where: { id },
      include: {
        reviews: { select: { rating: true } },
      },
    })
  }

  async update(id: string, dto: UpdateProductDto) {
    const existing = await this.prisma.product.findUnique({ where: { id } })
    if (!existing) throw new NotFoundException(`Product ${id} not found`)
    return this.prisma.product.update({
      where: { id },
      data: {
        ...dto,
        purchaseDate: dto.purchaseDate ? new Date(dto.purchaseDate) : undefined,
      },
    })
  }

  async remove(id: string) {
    const existing = await this.prisma.product.findUnique({ where: { id } })
    if (!existing) throw new NotFoundException(`Product ${id} not found`)
    await this.prisma.product.delete({ where: { id } })
    return { message: `Product ${id} deleted successfully` }
  }
}