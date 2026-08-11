import {
  IsString, IsNotEmpty, IsNumber,
  IsPositive, IsArray, ValidateNested,
  IsInt, Min, IsEmail,
} from 'class-validator'
import { Type } from 'class-transformer'

export class CreateOrderItemDto {
  @IsString() @IsNotEmpty()
  productId: string

  @IsString() @IsNotEmpty()
  productName: string

  @IsString() @IsNotEmpty()
  weight: string

  @IsNumber() @IsPositive()
  price: number

  @IsInt() @Min(1)
  quantity: number

  @IsString() @IsNotEmpty()
  image: string
}

export class CreateOrderDto {
  @IsString() @IsNotEmpty()
  userId: string

  @IsString() @IsNotEmpty()
  firstName: string

  @IsString() @IsNotEmpty()
  lastName: string

  @IsEmail()
  email: string

  @IsString() @IsNotEmpty()
  phone: string

  @IsString() @IsNotEmpty()
  address: string

  @IsString() @IsNotEmpty()
  city: string

  @IsString() @IsNotEmpty()
  state: string

  @IsString() @IsNotEmpty()
  zip: string

  @IsNumber() @IsPositive()
  subtotal: number

  @IsNumber() @IsPositive()
  tax: number

  @IsNumber() @IsPositive()
  total: number

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateOrderItemDto)
  items: CreateOrderItemDto[]
}