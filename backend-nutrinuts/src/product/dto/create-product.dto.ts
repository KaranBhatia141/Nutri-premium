import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsDateString,
  IsInt,
  Min,
  IsOptional,
  IsBoolean,
  IsArray,
} from 'class-validator'

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  name: string

  @IsString()
  @IsNotEmpty()
  category: string

  @IsString()
  @IsNotEmpty()
  description: string

  @IsString()
  @IsNotEmpty()
  image: string

  @IsNumber()
  @IsPositive()
  purchasePrice: number

  @IsNumber()
  @IsPositive()
  sellingPrice: number

  @IsNumber()
  @IsOptional()
  @Min(0)
  originalPrice?: number

  @IsDateString()
  purchaseDate: string

  @IsInt()
  @Min(0)
  stock: number

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  benefits?: string[]

  @IsBoolean()
  @IsOptional()
  isNew?: boolean

  @IsBoolean()
  @IsOptional()
  isSale?: boolean
}