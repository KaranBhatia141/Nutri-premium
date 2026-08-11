import { Controller, Get, Post, Patch, Delete, Param, Body } from '@nestjs/common'
import { ReviewService, UpdateReviewDto } from './review.service'
import { CreateReviewDto } from './dto/create-review.dto'

@Controller('reviews')
export class ReviewController {
  constructor(private readonly reviewService: ReviewService) {}

  @Post()
  create(@Body() dto: CreateReviewDto) {
    return this.reviewService.create(dto)
  }

  @Get('product/:productId')
  findAllForProduct(@Param('productId') productId: string) {
    return this.reviewService.findAllForProduct(productId)
  }

  @Get('product/:productId/summary')
  getRatingSummary(@Param('productId') productId: string) {
    return this.reviewService.getRatingSummary(productId)
  }

  @Patch(':id/:userId')
  update(
    @Param('id') id: string,
    @Param('userId') userId: string,
    @Body() dto: UpdateReviewDto,
  ) {
    return this.reviewService.update(id, userId, dto)
  }

  @Delete(':id/:userId')
  remove(@Param('id') id: string, @Param('userId') userId: string) {
    return this.reviewService.remove(id, userId)
  }
}