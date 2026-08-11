// review/dto/create-review.dto.ts
import { IsString, IsNotEmpty, IsInt, Min, Max, IsOptional } from 'class-validator'

export class CreateReviewDto {
  @IsString()
  @IsNotEmpty()
  productId: string   // ← must be here, must be named exactly 'productId'

  @IsString()
  @IsNotEmpty()
  userId: string

  @IsString()
  @IsNotEmpty()
  userName: string

  @IsInt()
  @Min(1)
  @Max(5)
  rating: number

  @IsString()
  @IsOptional()
  comment?: string
}