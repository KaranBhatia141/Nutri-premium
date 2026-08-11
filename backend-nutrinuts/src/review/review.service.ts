import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import { CreateReviewDto } from './dto/create-review.dto'

export class UpdateReviewDto {
  rating?: number
  comment?: string
}

@Injectable()
export class ReviewService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateReviewDto) {
    const product = await this.prisma.product.findUnique({
      where: { id: dto.productId },
    })
    if (!product) {
      throw new NotFoundException(`Product ${dto.productId} not found`)
    }
    return this.prisma.review.create({ data: dto })
  }

  findAllForProduct(productId: string) {
    return this.prisma.review.findMany({
      where: { productId },
      orderBy: { createdAt: 'desc' },
    })
  }

  async getRatingSummary(productId: string) {
    const reviews = await this.prisma.review.findMany({
      where: { productId },
      select: { rating: true },
    })
    const reviewCount = reviews.length
    const avgRating = reviewCount
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviewCount
      : 0
    return {
      avgRating: Math.round(avgRating * 10) / 10,
      reviewCount,
    }
  }

  async update(id: string, userId: string, dto: UpdateReviewDto) {
    const review = await this.prisma.review.findUnique({ where: { id } })
    if (!review) throw new NotFoundException('Review not found')
    if (review.userId !== userId) throw new ForbiddenException('You can only edit your own reviews')
    return this.prisma.review.update({
      where: { id },
      data: {
        ...(dto.rating !== undefined && { rating: dto.rating }),
        ...(dto.comment !== undefined && { comment: dto.comment }),
      },
    })
  }

  async remove(id: string, userId: string) {
    const review = await this.prisma.review.findUnique({ where: { id } })
    if (!review) throw new NotFoundException('Review not found')
    if (review.userId !== userId) throw new ForbiddenException('You can only delete your own reviews')
    return this.prisma.review.delete({ where: { id } })
  }
}